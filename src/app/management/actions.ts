'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Hardened administrative actions with strict role-based verification.
 */

import { adminDb, adminAuth, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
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

/**
 * Creates a new Institutional Inquiry.
 * Privacy Standard: Manifest PII is never stored in Firestore.
 */
export async function createInstitutionalInquiry(sessionToken: string, payload: {
  title: string;
  type: 'student_cohort' | 'corporate_mice' | 'sports_tour' | 'major_event';
  manifestRaw?: string;
}) {
  try {
    const { uid, user } = await requireActiveUser(sessionToken);
    if (!user.agencyId) throw new Error('UNAUTHORIZED');

    const title = String(payload?.title ?? '').trim();
    if (title.length < 2) throw new Error('VALIDATION_ERROR: Title required.');

    // Simulated Privacy-First Validation
    let rowCount = 0;
    if (payload.manifestRaw) {
      const rows = payload.manifestRaw.split('\n').filter(r => r.trim().length > 0);
      rowCount = Math.max(0, rows.length - 1); // Subtracting header
    }

    const ref = adminDb.collection('institutional_inquiries').doc();
    await ref.set({
      id: ref.id,
      agencyId: user.agencyId,
      requestedBy: uid,
      title,
      type: payload.type,
      status: 'pending',
      rowCount,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, inquiryId: ref.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateInquiryStatus(sessionToken: string, inquiryId: string, status: 'reviewing' | 'completed' | 'action_required') {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('institutional_inquiries').doc(inquiryId).update({
      status,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function createAgencyUser(sessionToken: string, payload: { email: string; agencyId: string | null; role: 'agency_owner' | 'agency_staff' | 'admin' }) {
  try {
    await requireAdmin(sessionToken);
    const email = String(payload?.email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Valid email required.');
    if (!['agency_owner', 'agency_staff', 'admin'].includes(payload?.role)) throw new Error('VALIDATION_ERROR: Invalid role.');
    
    let agencyId: string | null = null;
    if (payload.role !== 'admin') {
      agencyId = String(payload.agencyId ?? '');
      const a = await adminDb.collection('agencies').doc(agencyId).get();
      if (!a.exists || a.data()?.status !== 'active') throw new Error('VALIDATION_ERROR: Agency must exist and be active.');
    }
    
    let uid: string;
    try { 
      uid = (await adminAuth.getUserByEmail(email)).uid; 
    } catch { 
      uid = (await adminAuth.createUser({ email })).uid; 
    }
    
    await adminAuth.setCustomUserClaims(uid, { role: payload.role, ...(agencyId ? { agencyId } : {}) });
    await adminDb.collection('users').doc(uid).set(
      { uid, email, role: payload.role, agencyId, status: 'active', updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    await adminAuth.revokeRefreshTokens(uid);
    return { success: true, uid };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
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
    if (!['refund','claim','amendment'].includes(payload?.type)) throw new Error('VALIDATION_ERROR');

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
    await requireAdmin(sessionToken);
    if (!['resolved','rejected','in_review','action_required'].includes(newStatus)) throw new Error('VALIDATION_ERROR');
    if (notes.trim().length < 5) throw new Error('VALIDATION_ERROR: Note too short.');

    const requestRef = adminDb.collection('support_requests').doc(requestId);
    const snap = await requestRef.get();
    if (!snap.exists) throw new Error('NOT_FOUND');

    await requestRef.update({
      status: newStatus,
      resolutionNotes: notes,
      resolvedBy: (await verifySession(sessionToken)).uid,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function submitPartnerApplication(payload: { name: string; email: string; website?: string }) {
  try {
    const { name, email, isBot } = validateOnboarding(payload);
    if (isBot) return { success: true };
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
    await requireAdmin(sessionToken);
    const { name, email, isBot } = validateOnboarding(payload);
    if (isBot) throw new Error('VALIDATION_ERROR');
    if (await agencyWithEmailExists(email)) throw new Error('VALIDATION_ERROR: Email exists.');
    
    const ref = adminDb.collection('agencies').doc();
    await ref.set({
      id: ref.id,
      name,
      contactEmail: email,
      status: 'pending_review',
      requestedBy: (await verifySession(sessionToken)).uid,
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
    if (user.role !== 'admin' && (user.agencyId !== agencyId || user.role !== 'agency_owner')) throw new Error('UNAUTHORIZED');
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
    
    const ref = adminDb.collection('agencies').doc(agencyId);
    const s = await ref.get();
    if (!s.exists || s.data()?.status !== 'pending_review') throw new Error('VALIDATION_ERROR: Agency is not pending review.');

    await ref.update({ 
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
    
    const staff = await adminDb.collection('users').where('agencyId', '==', agencyId).get();
    await Promise.all(staff.docs.map((u: any) => adminAuth.revokeRefreshTokens(u.id)));
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Creates a new widget key for an agency.
 * Returns only the public ID. Secret is never returned.
 */
export async function createAgencyWidget(sessionToken: string, agencyId: string) {
  try {
    const uid = await requireAdmin(sessionToken);               // AWAIT IS MANDATORY
    const a = await adminDb.collection('agencies').doc(String(agencyId)).get();
    if (!a.exists || a.data()?.status !== 'active') {
      throw new Error('VALIDATION_ERROR: Agency must exist and be active.');
    }
    const { keyPrefix, keyHash } = generateWidgetKey(agencyId);
    const ref = adminDb.collection('agencyWidgets').doc();
    await ref.set({
      id: ref.id,
      agencyId,
      status: 'active',
      keyPrefix,
      keyHash,
      createdBy: uid,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true, widgetPublicId: keyPrefix };         // public ID only — no secret
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Rotates a widget key.
 * Returns only the new public ID.
 */
export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const uid = await requireAdmin(sessionToken);               // AWAIT IS MANDATORY
    const ref = adminDb.collection('agencyWidgets').doc(String(widgetId));
    const snap = await ref.get();
    if (!snap.exists) throw new Error('NOT_FOUND: Widget not found.');
    if (snap.data()!.status !== 'active') throw new Error('VALIDATION_ERROR: Only active widgets can be rotated.');
    const { keyPrefix, keyHash } = generateWidgetKey(snap.data()!.agencyId);
    await ref.update({
      keyPrefix,
      keyHash,
      updatedAt: FieldValue.serverTimestamp(),
      rotatedAt: FieldValue.serverTimestamp(),
      rotatedBy: uid
    });
    return { success: true, widgetPublicId: keyPrefix };         // a rotation issues a NEW public ID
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

function validateOnboarding(payload: { name: string; email: string; website?: string }) {
  if (payload?.website) return { name: '', email: '', isBot: true }; // Honeypot
  const name = String(payload?.name ?? '').trim();
  const email = String(payload?.email ?? '').trim().toLowerCase();
  if (name.length < 2 || name.length > 80) throw new Error('VALIDATION_ERROR: Agency name required.');
  if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Valid email required.');
  return { name, email, isBot: false };
}

async function agencyWithEmailExists(email: string) {
  const snap = await adminDb.collection('agencies')
    .where('contactEmail', '==', email)
    .where('status', 'in', ['pending_review', 'active'])
    .limit(1)
    .get();
  return !snap.empty;
}
