'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Every export here is a public endpoint. Authenticate and authorise INSIDE every function.
 * Never trust a client-sent agencyId, role or user.
 */

import { adminDb, verifySession, getAuthoritativeUser, adminAuth } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { generateWidgetKey } from '@/lib/server/widget-auth';
import { getOperationalImpact } from '@/lib/operational/adapter';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import { normalizeAllowedHost } from '@/lib/hostname';

// ───────────────────────── helpers (not exported) ─────────────────────────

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

/** Only messages that are safe to show a user leave the server. */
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
  if (name.length < 2 || name.length > 80) throw new Error('VALIDATION_ERROR: Agency name must be 2 to 80 characters.');
  if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: A valid email is required.');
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

// ───────────────────────── planning search ─────────────────────────

export async function queryFutureIntel(sessionToken: string, payload: {
  countryCode: string,
  date: string,
  purpose: 'travel' | 'business' | 'study'
}) {
  await requireActiveUser(sessionToken);
  const purposes = ['travel', 'business', 'study'];
  if (
    !COUNTRY_LABELS[String(payload?.countryCode)] ||
    !/^\d{4}-\d{2}-\d{2}$/.test(String(payload?.date)) ||
    !purposes.includes(String(payload?.purpose))
  ) {
    throw new Error('VALIDATION_ERROR: Invalid planning query.');
  }
  return getOperationalImpact({
    destination: payload.countryCode,
    startDate: payload.date,
    endDate: payload.date,
    purpose: payload.purpose
  });
}

// ───────────────────────── payouts (disabled) ─────────────────────────

/**
 * DISABLED. Settlement is not confirmed with the provider, so nothing may mark
 * commissions as paid. Original logic is kept below, commented, for later.
 */
export async function recordPayout(_sessionToken: string, _payload: {
  transactionIds: string[],
  payoutRef: string
}) {
  return { success: false as const, error: 'NOT_ENABLED' };
}

// ───────────────────────── support requests ─────────────────────────

/**
 * Agency user opens a refund / claim / amendment request.
 * Agency and user come from the SERVER record. The policy must exist in
 * policy_ledger with the SAME agencyId. (The previous version already
 * compared agencyId; this version also requires an active user + active
 * agency, builds the subject on the server, and writes request + ledger
 * status in one atomic batch.)
 */
export async function createSupportRequest(sessionToken: string, payload: {
  policyNumber: string,
  type: 'refund' | 'claim' | 'amendment',
  subject?: string,
  message: string,
  attachments?: string[]
}) {
  try {
    const { uid, user } = await requireActiveUser(sessionToken);
    if (!user.agencyId || (user.role !== 'agency_staff' && user.role !== 'agency_owner')) {
      throw new Error('UNAUTHORIZED: Agency account required.');
    }
    const agencySnap = await adminDb.collection('agencies').doc(user.agencyId).get();
    if (!agencySnap.exists || agencySnap.data()?.status !== 'active') {
      throw new Error('UNAUTHORIZED: Agency is not active.');
    }

    const type = String(payload?.type);
    if (!['refund', 'claim', 'amendment'].includes(type)) throw new Error('VALIDATION_ERROR: Invalid request type.');
    const policyNumber = String(payload?.policyNumber ?? '').trim();
    if (!/^[A-Za-z0-9._\-\/]{3,40}$/.test(policyNumber)) throw new Error('VALIDATION_ERROR: Invalid policy number.');
    const message = String(payload?.message ?? '').trim();
    if (message.length < 5 || message.length > 2000) throw new Error('VALIDATION_ERROR: Details must be 5 to 2000 characters.');

    const policySnap = await adminDb.collection('policy_ledger')
      .where('policyNumber', '==', policyNumber)
      .where('agencyId', '==', user.agencyId)
      .limit(1)
      .get();
    if (policySnap.empty) throw new Error('VALIDATION_ERROR: Policy not found for your agency.');

    const policyDoc = policySnap.docs[0];
    const policyData = policyDoc.data();
    // Small integrity guard: only an issued policy can enter a request flow
    // (stops a failed / reconciliation_required row being overwritten).
    if (policyData.status !== 'issued') {
      throw new Error('VALIDATION_ERROR: This policy is not in a state that accepts a new request.');
    }

    const statusMap: Record<string, string> = {
      refund: 'refund_pending',
      claim: 'claim_filed',
      amendment: 'amendment_requested'
    };

    const requestRef = adminDb.collection('support_requests').doc();
    const batch = adminDb.batch();
    batch.set(requestRef, {
      id: requestRef.id,
      policyNumber,
      agencyId: user.agencyId,
      requestedBy: uid,
      type,
      status: 'open',
      subject: `${type.toUpperCase()} request for ${policyNumber}`,
      message,
      attachments: [],
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    batch.update(policyDoc.ref, { status: statusMap[type], updatedAt: FieldValue.serverTimestamp() });
    await batch.commit();

    return { success: true, requestId: requestRef.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Admin records a decision on a request. It ONLY records status + note + who.
 * It does NOT call the provider, does NOT refund, does NOT touch the ledger.
 */
export async function updateSupportRequestStatus(
  sessionToken: string,
  requestId: string,
  newStatus: 'resolved' | 'rejected' | 'in_review' | 'action_required',
  notes: string
) {
  try {
    const uid = await requireAdmin(sessionToken);
    if (!['resolved', 'rejected', 'in_review', 'action_required'].includes(String(newStatus))) {
      throw new Error('VALIDATION_ERROR: Invalid status.');
    }
    const note = String(notes ?? '').trim();
    if (note.length < 5 || note.length > 1000) throw new Error('VALIDATION_ERROR: A note of 5 to 1000 characters is required.');

    const requestRef = adminDb.collection('support_requests').doc(String(requestId));
    const snap = await requestRef.get();
    if (!snap.exists) throw new Error('NOT_FOUND: Request not found.');

    await requestRef.update({
      status: newStatus,
      resolutionNotes: note,
      resolvedBy: uid,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/** DISABLED until a real documents/claims workflow exists. */
export async function generateClaimBundle(_sessionToken: string, _requestId: string) {
  return { success: false as const, error: 'NOT_ENABLED' };
}

// ───────────────────────── agency onboarding ─────────────────────────

/**
 * PUBLIC partner application (called from /partners). No login.
 * Always answers { success: true } for valid input — whether or not the email
 * already exists — so the form cannot be used to discover which emails are partners.
 */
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
        commissionRate: null,
        allowedDomains: [],
        totalCommissionPaid: 0,
        requestedBy: null,
        source: 'public_form',
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
    }
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/** ADMIN creates an agency record from the Network tab. */
export async function requestAgencyOnboarding(sessionToken: string, payload: { name: string; email: string }) {
  try {
    const uid = await requireAdmin(sessionToken);
    const { name, email } = validateOnboarding(payload);
    if (await agencyWithEmailExists(email)) {
      throw new Error('VALIDATION_ERROR: An agency with this contact email already exists.');
    }
    const ref = adminDb.collection('agencies').doc();
    await ref.set({
      id: ref.id,
      name,
      contactEmail: email,
      status: 'pending_review',
      commissionRate: null,
      allowedDomains: [],
      totalCommissionPaid: 0,
      requestedBy: uid,
      source: 'admin',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true, agencyId: ref.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

// ───────────────────────── agency settings ─────────────────────────

export async function updateAgencyBranding(sessionToken: string, agencyId: string, hexColor: string) {
  try {
    const { user } = await requireActiveUser(sessionToken);
    const isAdmin = user.role === 'admin';
    const isOwnOwner = user.role === 'agency_owner' && !!user.agencyId && user.agencyId === agencyId;
    if (!isAdmin && !isOwnOwner) throw new Error('UNAUTHORIZED');
    if (!HEX_RE.test(String(hexColor))) throw new Error('VALIDATION_ERROR: Colour must look like #RRGGBB.');

    const ref = adminDb.collection('agencies').doc(String(agencyId));
    if (!(await ref.get()).exists) throw new Error('NOT_FOUND: Agency not found.');
    await ref.update({ brandColor: hexColor, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateAgencyDomains(sessionToken: string, agencyId: string, domains: string[]) {
  try {
    await requireAdmin(sessionToken);
    if (!Array.isArray(domains) || domains.length > 20) throw new Error('VALIDATION_ERROR: Up to 20 domains allowed.');
    const clean: string[] = [];
    for (const d of domains) {
      const h = normalizeAllowedHost(d);
      if (!h) throw new Error(`VALIDATION_ERROR: "${String(d).slice(0, 60)}" is not a valid hostname.`);
      if (!clean.includes(h)) clean.push(h);
    }
    const ref = adminDb.collection('agencies').doc(String(agencyId));
    if (!(await ref.get()).exists) throw new Error('NOT_FOUND: Agency not found.');
    await ref.update({ allowedDomains: clean, updatedAt: FieldValue.serverTimestamp() });
    return { success: true, allowedDomains: clean };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    await requireAdmin(sessionToken);
    if (!isValidRate(commissionRate)) throw new Error('VALIDATION_ERROR: Commission rate must be between 0 and 1.');
    const ref = adminDb.collection('agencies').doc(String(agencyId));
    const snap = await ref.get();
    if (!snap.exists) throw new Error('NOT_FOUND: Agency not found.');
    if (snap.data()?.status !== 'pending_review') throw new Error('VALIDATION_ERROR: Only agencies pending review can be approved.');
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

/** Change the rate of an ALREADY ACTIVE agency. Affects future sales only (each sale stores commissionRateAtSale). */
export async function setCommissionRate(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    await requireAdmin(sessionToken);
    if (!isValidRate(commissionRate)) throw new Error('VALIDATION_ERROR: Commission rate must be between 0 and 1.');
    const ref = adminDb.collection('agencies').doc(String(agencyId));
    const snap = await ref.get();
    if (!snap.exists) throw new Error('NOT_FOUND: Agency not found.');
    if (snap.data()?.status !== 'active') throw new Error('VALIDATION_ERROR: Agency is not active.');
    await ref.update({ commissionRate: Number(commissionRate.toFixed(4)), updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function suspendAgency(sessionToken: string, agencyId: string) {
  try {
    await requireAdmin(sessionToken);
    const ref = adminDb.collection('agencies').doc(String(agencyId));
    if (!(await ref.get()).exists) throw new Error('NOT_FOUND: Agency not found.');
    await ref.update({ status: 'suspended', updatedAt: FieldValue.serverTimestamp() });

    const usersSnap = await adminDb.collection('users').where('agencyId', '==', agencyId).get();
    await Promise.all(usersSnap.docs.map(u => adminAuth.revokeRefreshTokens(u.id)));
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

// ───────────────────────── users ─────────────────────────

/**
 * Admin: may create any role. Active agency_owner: may only create agency_staff
 * inside THEIR OWN agency. Nobody but an admin can create an admin, create users
 * in another agency, or take over an existing account of another agency/admin.
 */
export async function createAgencyUser(sessionToken: string, payload: {
  email: string, agencyId: string, role: 'agency_staff' | 'agency_owner' | 'admin'
}) {
  try {
    const decoded = await verifySession(sessionToken);
    const caller = await getAuthoritativeUser(decoded.uid);
    if (caller.status !== 'active') throw new Error('UNAUTHORIZED');
    const callerIsAdmin = caller.role === 'admin';
    const callerIsOwner = caller.role === 'agency_owner' && !!caller.agencyId;
    if (!callerIsAdmin && !callerIsOwner) throw new Error('UNAUTHORIZED');

    const role = String(payload?.role);
    if (!['agency_staff', 'agency_owner', 'admin'].includes(role)) throw new Error('VALIDATION_ERROR: Invalid role.');
    if (!callerIsAdmin) {
      if (role !== 'agency_staff') throw new Error('UNAUTHORIZED');
      if (String(payload?.agencyId) !== caller.agencyId) throw new Error('UNAUTHORIZED');
    }

    const email = String(payload?.email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: A valid email is required.');

    let agencyId: string | null = null;
    if (role !== 'admin') {
      agencyId = String(payload?.agencyId ?? '');
      const a = await adminDb.collection('agencies').doc(agencyId).get();
      if (!a.exists || a.data()?.status !== 'active') throw new Error('VALIDATION_ERROR: Target agency is not active.');
    }

    let authUser;
    try { authUser = await adminAuth.getUserByEmail(email); }
    catch { authUser = await adminAuth.createUser({ email }); }

    const existing = await adminDb.collection('users').doc(authUser.uid).get();
    if (existing.exists && !callerIsAdmin) {
      const ex = existing.data()!;
      if (ex.role === 'admin' || ex.agencyId !== agencyId) {
        throw new Error('VALIDATION_ERROR: This email already belongs to another account.');
      }
    }

    const claims: any = { role };
    if (role !== 'admin') claims.agencyId = agencyId;
    await adminAuth.setCustomUserClaims(authUser.uid, claims);

    await adminDb.collection('users').doc(authUser.uid).set({
      uid: authUser.uid,
      email,
      role,
      agencyId: role === 'admin' ? null : agencyId,
      status: 'active',
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });

    return { success: true, uid: authUser.uid };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

// ───────────────────────── widgets ─────────────────────────
// The embed uses ONLY the public widget ID (keyPrefix). The hash is stored but no secret is ever shown.

export async function createAgencyWidget(sessionToken: string, agencyId: string) {
  try {
    const uid = await requireAdmin(sessionToken);
    const aSnap = await adminDb.collection('agencies').doc(String(agencyId)).get();
    if (!aSnap.exists || aSnap.data()?.status !== 'active') throw new Error('VALIDATION_ERROR: Agency must be active.');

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
    return { success: true, widgetPublicId: keyPrefix };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/** Rotating issues a NEW public ID. The partner must update their embed. A revoked widget cannot be rotated back to life. */
export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const uid = await requireAdmin(sessionToken);
    const ref = adminDb.collection('agencyWidgets').doc(String(widgetId));
    const snap = await ref.get();
    if (!snap.exists) throw new Error('NOT_FOUND: Widget not found.');
    const data = snap.data()!;
    if (data.status !== 'active') throw new Error('VALIDATION_ERROR: Only active widgets can be rotated.');

    const { keyPrefix, keyHash } = generateWidgetKey(data.agencyId);
    await ref.update({
      keyPrefix,
      keyHash,
      updatedAt: FieldValue.serverTimestamp(),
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
    const uid = await requireAdmin(sessionToken);
    const ref = adminDb.collection('agencyWidgets').doc(String(widgetId));
    if (!(await ref.get()).exists) throw new Error('NOT_FOUND: Widget not found.');
    await ref.update({
      status: 'revoked',
      revokedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}
