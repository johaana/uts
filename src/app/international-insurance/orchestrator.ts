'use server';

/**
 * @fileOverview Utsavs Transaction Orchestrator v5.5
 * Implements fault-tolerant ledger writes with explicit Trusted Context resolution.
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { getAsegoPlans, createAsegoPolicy, AsegoCredentials } from './actions';
import { FieldValue } from 'firebase-admin/firestore';
import { TrustedAgencyContext } from '@/lib/server/widget-auth';
import { headers } from 'next/headers';
import { authenticateWidgetRequest } from '@/lib/server/widget-auth';

/**
 * Strict Environment Assertion - Fail Closed
 */
function assertEnvironmentSafety() {
  const env = process.env.UTSAVS_ASEGO_ENV;
  const baseUrl = process.env.ASEGO_BASE_URL || "";
  
  if (env !== 'uat' && env !== 'production') {
    throw new Error("CONFIG_ERROR: environment");
  }

  if (env === 'production') {
    if (!baseUrl || baseUrl.includes('dolphin.asego.in')) {
      throw new Error("CONFIG_ERROR: environment");
    }
  } else if (env === 'uat') {
    if (baseUrl !== "" && !baseUrl.includes('dolphin.asego.in')) {
      throw new Error("CONFIG_ERROR: environment");
    }
  }
  return env;
}

/**
 * Resolves context for an authenticated agency user.
 */
async function resolveAuthContext(token: string): Promise<TrustedAgencyContext> {
  const decoded = await verifySession(token);
  const user = await getAuthoritativeUser(decoded.uid);
  if (user.status !== 'active') throw new Error("UNAUTHORIZED");
  if (!user.agencyId) throw new Error("UNAUTHORIZED: No agency assigned.");
  
  return {
    agencyId: user.agencyId,
    source: 'authenticated_session'
  };
}

/**
 * Entry Point: Authenticated Session Issuance
 */
export async function issuePolicyAuthenticated(payload: any, sessionToken: string, idempotencyKey: string) {
  const context = await resolveAuthContext(sessionToken);
  return orchestrateIssuance(payload, context, idempotencyKey);
}

/**
 * Entry Point: Anonymous Widget Issuance (Server-Verified Key + Origin)
 */
export async function issuePolicyFromWidget(payload: any, widgetKey: string, idempotencyKey: string) {
  const origin = (await headers()).get('origin');
  const context = await authenticateWidgetRequest(origin, widgetKey);
  return orchestrateIssuance(payload, context, idempotencyKey);
}

/**
 * Core Orchestrator: Trusts ONLY the server-resolved context.
 */
export async function orchestrateIssuance(payload: any, context: TrustedAgencyContext, idempotencyKey: string) {
  const txRef = `TX-${Math.random().toString(36).substring(7).toUpperCase()}`;
  
  try {
    const validatedEnv = assertEnvironmentSafety();

    // 1. Resolve Authority from Context (Browser agencyId is ignored)
    const agencyId = context.agencyId;
    if (!agencyId) throw new Error("UNAUTHORIZED");

    // Resolve Agency Commercials
    const agencyRef = adminDb.collection('agencies').doc(agencyId);
    const agencySnap = await agencyRef.get();
    const agencyData = agencySnap.data();

    if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
      throw new Error("UNAUTHORIZED");
    }

    const commissionRate = agencyData.commissionRate;
    if (typeof commissionRate !== 'number' || !Number.isFinite(commissionRate)) {
      throw new Error("CONFIG_ERROR: commission rate");
    }

    // 2. Authoritative Price Verification (Server-Side Re-fetch)
    const asegoCreds: AsegoCredentials = {
      partnerId: process.env.UTSAVS_PARTNER_ID || '',
      sign: process.env.UTSAVS_SIGN || '',
      reference: process.env.UTSAVS_REFERENCE || ''
    };

    const planRes = await getAsegoPlans({
      age: String(payload.age),
      duration: String(payload.duration),
      categoryId: payload.categoryId
    }, asegoCreds);

    if (!planRes.success) throw new Error("INTERNAL_ERROR");
    
    const matchedPlan = planRes.data.find((p: any) => p.planId === payload.planId);
    if (!matchedPlan) throw new Error("VALIDATION_ERROR: Plan no longer available.");
    
    const authoritativePremium = Number(matchedPlan.premium);
    if (authoritativePremium !== Number(payload.premium)) {
      throw new Error("VALIDATION_ERROR: Price mismatch. Please refresh quotes.");
    }

    const commissionAmount = Number((authoritativePremium * commissionRate).toFixed(2));
    const utsavsShareAmount = Number((authoritativePremium - commissionAmount).toFixed(2));

    // 3. Namespaced Idempotency
    const cleanKey = String(idempotencyKey || "").replace(/[^a-zA-Z0-9]/g, '');
    if (!cleanKey) throw new Error("VALIDATION_ERROR: Idempotency key required.");
    
    const namespacedId = `${agencyId}_${cleanKey}`;
    const ledgerRef = adminDb.collection('policy_ledger').doc(namespacedId);

    // 4. Create PENDING Record with Attribution metadata
    try {
      await ledgerRef.create({
        transactionId: namespacedId,
        txRef,
        agencyId,
        attribution: {
          source: context.source,
          widgetId: context.widgetId || null,
          origin: context.origin || null
        },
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
        const snap = await ledgerRef.get();
        const data = snap.data();
        if (data?.status === 'issued') return { success: true, policyNumber: data.policyNumber, ref: data.txRef };
        throw new Error("VALIDATION_ERROR: Idempotency locked.");
      }
      throw e;
    }

    // 5. Call Frozen Asego Engine with Pinned Payload
    const issuePayload = { 
      ...payload, 
      planId: matchedPlan.planId, 
      insurerId: matchedPlan.insurerId ?? payload.insurerId, 
      premium: authoritativePremium 
    };

    let asegoRes;
    try {
      asegoRes = await createAsegoPolicy(issuePayload, asegoCreds);
    } catch (asegoErr: any) {
      try {
        await ledgerRef.update({
          status: 'reconciliation_required',
          errorCode: 'PROVIDER_EXCEPTION',
          updatedAt: FieldValue.serverTimestamp()
        });
      } catch (err) {}
      console.error(`PROVIDER_EXCEPTION [${txRef}] ledger=${namespacedId}`);
      return { 
        success: false, 
        error: 'PROVIDER_STATUS_UNKNOWN', 
        msg: "Transaction status is uncertain. DO NOT retry. Contact support with reference.",
        ref: txRef 
      };
    }

    // 6. Finalize Ledger with Retry Loop
    if (asegoRes.success) {
      const policyData = Array.isArray(asegoRes.data) ? asegoRes.data[0] : asegoRes.data;
      const policyNumber = policyData?.policyNumber;

      if (!policyNumber) {
        await ledgerRef.update({ status: 'reconciliation_required', errorCode: 'MISSING_REF', updatedAt: FieldValue.serverTimestamp() });
        return { success: false, error: "RECONCILIATION_REQUIRED", msg: "Policy number missing from provider response.", ref: txRef };
      }

      const finalize = {
        status: 'issued',
        policyNumber,
        documentUrl: policyData.policyUrl || '',
        updatedAt: FieldValue.serverTimestamp(),
      };

      let written = false;
      for (let i = 0; i < 2 && !written; i++) {
        try {
          await ledgerRef.update(finalize);
          written = true;
        } catch (updateErr) {
          // loop retry
        }
      }

      if (!written) {
        console.error(`CRITICAL_RECONCILIATION [${txRef}] ledger=${namespacedId} policy=${policyNumber}`);
        try {
          await ledgerRef.update({
            status: 'reconciliation_required',
            policyNumber,
            errorCode: 'LEDGER_FINALIZE_FAILED',
            updatedAt: FieldValue.serverTimestamp(),
          });
        } catch (err) {}
        return { success: true, policyNumber, warning: 'LEDGER_PENDING', ref: txRef };
      }

      return { success: true, policyNumber, ref: txRef };
    } else {
      await ledgerRef.update({
        status: 'failed',
        errorCode: 'PROVIDER_REJECTED',
        updatedAt: FieldValue.serverTimestamp()
      });
      return { success: false, error: 'ISSUANCE_FAILED', ref: txRef };
    }

  } catch (error: any) {
    const isClientSafe = error.message.startsWith("UNAUTHORIZED") || error.message.startsWith("VALIDATION_ERROR");
    console.error(`ORCHESTRATION_FAILURE [${txRef}]:`, error.message);
    
    return { 
      success: false, 
      error: isClientSafe ? error.message : "INTERNAL_ERROR",
      ref: txRef 
    };
  }
}
