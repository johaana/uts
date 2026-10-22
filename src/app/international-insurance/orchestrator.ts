'use server';

/**
 * @fileOverview Utsavs Transaction Orchestrator v6.1
 * Implements Step 8: Hardened Idempotency and Ledger Reconciliation.
 * Enforces atomic creation and fault-tolerant issuance state machine.
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { getAsegoPlans, createAsegoPolicy } from './actions';
import type { AsegoCredentials } from './actions';
import { FieldValue } from 'firebase-admin/firestore';
import { isBefore, startOfToday } from 'date-fns';

type IssueContext = { agencyId: string; userId: string; source: 'authenticated_session' };

function assertEnvironmentSafety() {
  const env = process.env.UTSAVS_ASEGO_ENV;
  const baseUrl = process.env.ASEGO_BASE_URL || '';

  if (env !== 'uat' && env !== 'production') {
    throw new Error('CONFIG_ERROR: environment');
  }
  if (env === 'production') {
    if (!baseUrl || baseUrl.includes('dolphin.asego.in')) {
      throw new Error('CONFIG_ERROR: environment');
    }
  } else if (env === 'uat') {
    if (baseUrl !== '' && !baseUrl.includes('dolphin.asego.in')) {
      throw new Error('CONFIG_ERROR: environment');
    }
  }
  return env;
}

function parseQuoteParams(p: { age: unknown; duration: unknown; categoryId: unknown }) {
  const age = Number(p?.age);
  const dur = Number(p?.duration);
  const cat = String(p?.categoryId ?? '');
  if (
    !Number.isInteger(age) || age < 0 || age > 100 ||
    !Number.isInteger(dur) || dur < 1 || dur > 365 ||
    !/^CT_\d+$/.test(cat)
  ) return null;
  return { age: String(age), duration: String(dur), categoryId: cat };
}

function providerCreds(): AsegoCredentials {
  return {
    partnerId: process.env.UTSAVS_PARTNER_ID || '',
    sign: process.env.UTSAVS_SIGN || '',
    reference: process.env.UTSAVS_REFERENCE || ''
  };
}

async function resolveAuthContext(token: string): Promise<IssueContext> {
  const decoded = await verifySession(token);
  const user = await getAuthoritativeUser(decoded.uid);
  if (user.status !== 'active') throw new Error('UNAUTHORIZED');
  if (!user.agencyId) throw new Error('UNAUTHORIZED: No agency assigned.');
  return { agencyId: user.agencyId, userId: decoded.uid, source: 'authenticated_session' };
}

export async function issuePolicyAuthenticated(payload: any, sessionToken: string, idempotencyKey: string) {
  let context: IssueContext;
  try {
    context = await resolveAuthContext(sessionToken);
  } catch (e: any) {
    const m = String(e?.message ?? '');
    return { success: false, error: m.startsWith('UNAUTHORIZED') ? m : 'UNAUTHORIZED' };
  }
  return orchestrateIssuance(payload, context, idempotencyKey);
}

export async function getQuotesAuthenticated(
  sessionToken: string,
  params: { age: string; duration: string; categoryId: string }
) {
  try {
    const ctx = await resolveAuthContext(sessionToken);
    const a = await adminDb.collection('agencies').doc(ctx.agencyId).get();
    if (!a.exists || a.data()?.status !== 'active') return { success: false, error: 'UNAUTHORIZED' };

    const q = parseQuoteParams(params);
    if (!q) return { success: false, error: 'VALIDATION_ERROR: Invalid quote request.' };

    assertEnvironmentSafety();
    const res = await getAsegoPlans(q, providerCreds());
    if (!res.success) return { success: false, error: 'INTERNAL_ERROR' };

    return {
      success: true,
      data: (res.data as any[]).map((p: any) => ({
        planId: p.planId, name: p.name, premium: p.premium,
        insurerId: p.insurerId, insurer: p.insurer, currency: p.currency
      }))
    };
  } catch (e: any) {
    const m = String(e?.message ?? '');
    return { success: false, error: m.startsWith('UNAUTHORIZED') ? m : 'INTERNAL_ERROR' };
  }
}

async function orchestrateIssuance(payload: any, context: IssueContext, idempotencyKey: string) {
  const txRef = `TX-${Math.random().toString(36).substring(7).toUpperCase()}`;

  try {
    const validatedEnv = assertEnvironmentSafety();
    const agencyId = context.agencyId;

    // A. Input Validation
    const tName = String(payload?.name ?? '').trim();
    const tPassport = String(payload?.passport ?? '').trim();
    const startDate = String(payload?.startDate ?? '');
    const dob = String(payload?.dob ?? '');
    const confirmedPremium = Number(payload?.premium);

    if (tName.length < 2 || tName.length > 80 || !/^[A-Za-z0-9]{5,15}$/.test(tPassport) || !dob || !startDate) {
      throw new Error('VALIDATION_ERROR: Please check traveller name, passport, date of birth and travel dates.');
    }

    if (isBefore(new Date(startDate + 'T00:00:00'), startOfToday())) {
      throw new Error('VALIDATION_ERROR: Back-dated policies are not permitted.');
    }

    const agencySnap = await adminDb.collection('agencies').doc(agencyId).get();
    const agencyData = agencySnap.data();
    if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
      throw new Error('UNAUTHORIZED');
    }

    const commissionRate = agencyData.commissionRate;
    if (typeof commissionRate !== 'number' || !Number.isFinite(commissionRate)) {
      throw new Error('CONFIG_ERROR: commission rate');
    }

    const asegoCreds = providerCreds();
    const q = parseQuoteParams({ age: payload?.age, duration: payload?.duration, categoryId: payload?.categoryId });
    if (!q) throw new Error('VALIDATION_ERROR: Invalid quote request.');

    const planRes = await getAsegoPlans(q, asegoCreds);
    if (!planRes.success) throw new Error('INTERNAL_ERROR');

    const matchedPlan = (planRes.data as any[]).find((p: any) => p.planId === payload.planId);
    if (!matchedPlan) throw new Error('VALIDATION_ERROR: Plan no longer available.');

    const authoritativePremium = Number(matchedPlan.premium);
    if (Math.abs(authoritativePremium - confirmedPremium) > 0.01) {
      throw new Error('VALIDATION_ERROR: Premium mismatch. Please refresh quotes.');
    }

    const commissionAmount = Number((authoritativePremium * commissionRate).toFixed(2));
    const utsavsShareAmount = Number((authoritativePremium - commissionAmount).toFixed(2));

    const cleanKey = String(idempotencyKey || '').replace(/[^a-zA-Z0-9]/g, '');
    if (!cleanKey) throw new Error('VALIDATION_ERROR: Idempotency key required.');

    const namespacedId = `${agencyId}_${context.userId}_${cleanKey}`;
    const ledgerRef = adminDb.collection('policy_ledger').doc(namespacedId);

    // B. Atomic Idempotency Check & Pending Creation
    try {
      await ledgerRef.create({
        transactionId: namespacedId,
        txRef,
        agencyId,
        agencyUserId: context.userId,
        attribution: { source: context.source, widgetId: null, origin: null },
        status: 'pending',
        travelerName: payload.name,
        premiumAmount: authoritativePremium,
        commissionRateAtSale: commissionRate,
        commissionAmount,
        utsavsShareAmount,
        environment: validatedEnv,
        providerId: 'asego',
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
    } catch (e: any) {
      if (e.code === 6) { // ALREADY_EXISTS
        const data = (await ledgerRef.get()).data();
        if (data && data.agencyId === agencyId) {
          if (data.status === 'issued') return { success: true, policyNumber: data.policyNumber, ref: data.txRef };
        }
        throw new Error('VALIDATION_ERROR: Idempotency locked. This request is already processed or pending.');
      }
      throw e;
    }

    // C. External Provider Call
    const issuePayload = {
      ...payload,
      age: Number(q.age),
      duration: Number(q.duration),
      categoryId: q.categoryId,
      planId: matchedPlan.planId,
      insurerId: matchedPlan.insurerId ?? payload.insurerId,
      premium: authoritativePremium,
      orderId: namespacedId
    };

    let asegoRes;
    try {
      asegoRes = await createAsegoPolicy(issuePayload, asegoCreds);
    } catch (asegoErr: any) {
      console.error(`PROVIDER_EXCEPTION [${txRef}] ledger=${namespacedId}`);
      try {
        await ledgerRef.update({ status: 'reconciliation_required', errorCode: 'PROVIDER_EXCEPTION', updatedAt: FieldValue.serverTimestamp() });
      } catch (err) {}
      return {
        success: false,
        error: 'PROVIDER_STATUS_UNKNOWN',
        msg: 'Transaction status is uncertain. DO NOT retry. Contact support with reference.',
        ref: txRef
      };
    }

    // D. Finalize Ledger
    if (asegoRes.success) {
      const policyData = Array.isArray(asegoRes.data) ? asegoRes.data[0] : asegoRes.data;
      const policyNumber = policyData?.policyNumber;

      if (!policyNumber) {
        await ledgerRef.update({ status: 'reconciliation_required', errorCode: 'MISSING_REF', updatedAt: FieldValue.serverTimestamp() });
        return { success: false, error: 'RECONCILIATION_REQUIRED', ref: txRef };
      }

      let written = false;
      for (let i = 0; i < 3 && !written; i++) {
        try {
          await ledgerRef.update({ 
            status: 'issued', 
            policyNumber, 
            documentUrl: policyData.policyUrl || '', 
            updatedAt: FieldValue.serverTimestamp() 
          });
          written = true;
        } catch { /* retry */ }
      }

      if (!written) {
        console.error(`CRITICAL_RECONCILIATION [${txRef}] ledger=${namespacedId} policy=${policyNumber}`);
        try { await ledgerRef.update({ status: 'reconciliation_required', policyNumber, errorCode: 'LEDGER_FINALIZE_FAILED', updatedAt: FieldValue.serverTimestamp() }); } catch {}
        return { success: true, policyNumber, warning: 'LEDGER_PENDING', ref: txRef };
      }

      return { success: true, policyNumber, ref: txRef };
    } else {
      await ledgerRef.update({ status: 'failed', errorCode: 'PROVIDER_REJECTED', updatedAt: FieldValue.serverTimestamp() });
      return { success: false, error: 'ISSUANCE_FAILED', ref: txRef };
    }
  } catch (error: any) {
    console.error(`ORCHESTRATION_FAILURE [${txRef}]:`, error?.message);
    const isClientSafe = String(error?.message ?? '').startsWith('UNAUTHORIZED') || String(error?.message ?? '').startsWith('VALIDATION_ERROR');
    return { success: false, error: isClientSafe ? error.message : 'INTERNAL_ERROR', ref: txRef };
  }
}
