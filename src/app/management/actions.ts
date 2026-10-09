'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Hardened administrative actions with strict role-based verification.
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { generateWidgetKey } from '@/lib/server/widget-auth';
import { getOperationalImpact } from '@/lib/operational/adapter';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import { normalizeAllowedHost } from '@/lib/hostname';

async function requireAdmin(sessionToken: string) {
  const decoded = await verifySession(sessionToken);
  const u = await getAuthoritativeUser(decoded.uid);
  if (u.role !== 'admin' || u.status !== 'active') throw new Error('UNAUTHORIZED');
  return decoded.uid;
}

async function requireActiveUser(sessionToken: string) {
  const decoded = await verifySession(sessionToken);
  const user = await getAuthoritativeUser(decoded.uid);
  if (user.status !== 'active') throw new Error('UNAUTHORIZED');
  return { uid: decoded.uid, user };
}

function safeError(error: any): string {
  const m = String(error?.message ?? '');
  if (/^(UNAUTHORIZED|VALIDATION_ERROR|NOT_ENABLED|NOT_FOUND)/.test(m)) return m;
  console.error('MANAGEMENT_ACTION_FAILURE:', m);
  return 'INTERNAL_ERROR';
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const isValidRate = (r: unknown): r is number =>
  typeof r === 'number' && Number.isFinite(r) && r >= 0 && r <= 1;

function validateOnboarding(payload: { name: string; email: string }) {
  const name = String(payload?.name ?? '').trim();
  const email = String(payload?.email ?? '').trim().toLowerCase();
  if (name.length < 2 || name.length > 80) throw new Error('VALIDATION_ERROR: Agency name required.');
  if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Valid email required.');
  return { name, email };
}

async function agencyWithEmailExists(email: string) {
  const snap = await adminDb.collection('agencies')
    .where('contactEmail', '==', email)
    .where('status', 'in', ['pending_review', 'active'])
    .limit(1)
    .get();
  return !snap.empty;
}

export async function queryFutureIntel(sessionToken: string, payload: {
  countryCode: string,
  date: string,
  purpose: 'travel' | 'business' | 'study'
}) {
  await requireActiveUser(sessionToken);
  if (!COUNTRY_LABELS[payload?.countryCode] || !payload?.date) {
    throw new Error('VALIDATION_ERROR: Invalid query.');
  }
  return getOperationalImpact({
    destination: payload.countryCode,
    startDate: payload.date,
    endDate: payload.date,
    purpose: payload.purpose
  });
}

export async function createSupportRequest(sessionToken: string, payload: {
  policyNumber: string,
  type: 'refund' | 'claim' | 'amendment',
  message: string
}) {
  try {
    const { uid, user } = await requireActiveUser(sessionToken);
    if (!user.agencyId) throw new Error('UNAUTHORIZED');

    const policyNumber = String(payload?.policyNumber ?? '').trim();
    const message = String(payload?.message ?? '').trim();
    if (message.length < 5) throw new Error('VALIDATION_ERROR: Message too short.');

    const policySnap = await adminDb.collection('policy_ledger')
      .where('policyNumber', '==', policyNumber)
      .where('agencyId', '==', user.agencyId)
      .limit(1)
      .get();
    if (policySnap.empty) throw new Error('NOT_FOUND: Policy not associated with your agency.');

    const requestRef = adminDb.collection('support_requests').doc();
    await requestRef.set({
      id: requestRef.id,
      policyNumber,
      agencyId: user.agencyId,
      requestedBy: uid,
      type: payload.type,
      status: 'open',
      subject: `${payload.type.toUpperCase()} request for ${policyNumber}`,
      message,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, requestId: requestRef.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateSupportRequestStatus(
  sessionToken: string,
  requestId: string,
  newStatus: 'resolved' | 'rejected' | 'in_review' | 'action_required',
  notes: string
) {
  try {
    const uid = await requireAdmin(sessionToken);
    const requestRef = adminDb.collection('support_requests').doc(requestId);
    const snap = await requestRef.get();
    if (!snap.exists) throw new Error('NOT_FOUND');

    await requestRef.update({
      status: newStatus,
      resolutionNotes: notes,
      resolvedBy: uid,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function submitPartnerApplication(payload: { name: string; email: string }) {
  try {
    const { name, email } = validateOnboarding(payload);
    if (!(await agencyWithEmailExists(email))) {
      const ref = adminDb.collection('agencies').doc();
      await ref.set({
        id: ref.id,
        name,
        contactEmail: email,
        status: 'pending_review',
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
    }
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function requestAgencyOnboarding(sessionToken: string, payload: { name: string; email: string }) {
  try {
    const uid = await requireAdmin(sessionToken);
    const { name, email } = validateOnboarding(payload);
    if (await agencyWithEmailExists(email)) throw new Error('VALIDATION_ERROR: Email exists.');
    
    const ref = adminDb.collection('agencies').doc();
    await ref.set({
      id: ref.id,
      name,
      contactEmail: email,
      status: 'pending_review',
      requestedBy: uid,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true, agencyId: ref.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateAgencyBranding(sessionToken: string, agencyId: string, hexColor: string) {
  try {
    const { user } = await requireActiveUser(sessionToken);
    if (user.role !== 'admin' && user.agencyId !== agencyId) throw new Error('UNAUTHORIZED');
    if (!HEX_RE.test(hexColor)) throw new Error('VALIDATION_ERROR: Invalid hex.');

    await adminDb.collection('agencies').doc(agencyId).update({
      brandColor: hexColor,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateAgencyDomains(sessionToken: string, agencyId: string, domains: string[]) {
  try {
    await requireAdmin(sessionToken);
    const clean = Array.from(new Set(domains.map(d => normalizeAllowedHost(d)).filter(Boolean))) as string[];
    await adminDb.collection('agencies').doc(agencyId).update({
      allowedDomains: clean,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true, allowedDomains: clean };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateAgencyCommission(sessionToken: string, agencyId: string, rate: number) {
  try {
    await requireAdmin(sessionToken);
    if (!isValidRate(rate)) throw new Error('VALIDATION_ERROR: Invalid commission rate.');
    
    await adminDb.collection('agencies').doc(agencyId).update({
      commissionRate: Number(rate.toFixed(4)),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    await requireAdmin(sessionToken);
    if (!isValidRate(commissionRate)) throw new Error('VALIDATION_ERROR');
    
    await adminDb.collection('agencies').doc(agencyId).update({
      status: 'active',
      commissionRate: Number(commissionRate.toFixed(4)),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function suspendAgency(sessionToken: string, agencyId: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('agencies').doc(agencyId).update({
      status: 'suspended',
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function createAgencyWidget(sessionToken: string, agencyId: string) {
  try {
    const uid = await requireAdmin(sessionToken);
    const { keyPrefix, keyHash } = generateWidgetKey(agencyId);
    const ref = adminDb.collection('agencyWidgets').doc();
    await ref.set({
      id: ref.id,
      agencyId,
      status: 'active',
      keyPrefix,
      keyHash,
      createdBy: uid,
      createdAt: FieldValue.serverTimestamp()
    });
    return { success: true, widgetPublicId: keyPrefix };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const uid = await requireAdmin(sessionToken);
    const ref = adminDb.collection('agencyWidgets').doc(widgetId);
    const snap = await ref.get();
    if (!snap.exists) throw new Error('NOT_FOUND');

    const { keyPrefix, keyHash } = generateWidgetKey(snap.data()!.agencyId);
    await ref.update({
      keyPrefix,
      keyHash,
      rotatedAt: FieldValue.serverTimestamp(),
      rotatedBy: uid
    });
    return { success: true, widgetPublicId: keyPrefix };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function revokeAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('agencyWidgets').doc(widgetId).update({
      status: 'revoked',
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}
