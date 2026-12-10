
'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Refactored for Phase A Lead Foundation. Unified Sales Desk logic.
 */

import { adminDb, adminAuth, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import * as crypto from 'crypto';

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
const URL_RE = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;

const isValidRate = (r: unknown): r is number =>
  typeof r === 'number' && Number.isFinite(r) && r >= 0 && r <= 1;

/**
 * Internal utility to create a lead in the Sales Desk.
 * Never throws publicly to ensure primary workflows (like application submission) aren't blocked.
 */
async function logLeadInternal(payload: {
  category: string;
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  description: string;
  source: string;
  sourceReference?: string;
}) {
  try {
    const ref = adminDb.collection('leads').doc();
    await ref.set({
      id: ref.id,
      ...payload,
      status: 'new',
      priority: 'medium',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      internalNotes: '',
      nextFollowUp: null
    });
    return ref.id;
  } catch (err) {
    console.error('LEAD_LOGGING_FAILED:', err);
    return null;
  }
}

/**
 * Public-facing lead submission (e.g., from Contact Us or Crisp)
 */
export async function submitLeadPublic(payload: any) {
  try {
    const email = String(payload?.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Invalid email.');

    return await logLeadInternal({
      category: payload.category || 'other',
      companyName: payload.companyName || 'Individual',
      contactName: payload.contactName || 'Enquirer',
      email,
      phone: payload.phone,
      website: payload.website,
      description: payload.description || 'General enquiry',
      source: payload.source || 'website'
    });
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function updateLeadStatus(sessionToken: string, leadId: string, status: string, notes?: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('leads').doc(leadId).update({
      status,
      updatedAt: FieldValue.serverTimestamp(),
      internalNotes: notes ? FieldValue.arrayUnion({ note: notes, timestamp: new Date().toISOString() }) : FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function submitPartnerApplication(payload: {
  type: 'api' | 'widget' | 'institutional';
  companyName: string;
  contactName: string;
  businessEmail: string;
  website: string;
  useCase?: string;
  estimatedVolume?: number;
  jurisdictions?: string[];
  honeypot?: string; 
}) {
  try {
    if (payload.honeypot && payload.honeypot.trim().length > 0) {
      return { success: true }; 
    }

    const type = payload.type;
    if (!['api', 'widget', 'institutional'].includes(type)) {
      throw new Error('VALIDATION_ERROR: Invalid application type.');
    }

    const companyName = String(payload.companyName || '').trim();
    const contactName = String(payload.contactName || '').trim();
    const businessEmail = String(payload.businessEmail || '').trim().toLowerCase();
    const website = String(payload.website || '').trim().toLowerCase();

    if (companyName.length < 2) throw new Error('VALIDATION_ERROR: Company name too short.');
    if (contactName.length < 2) throw new Error('VALIDATION_ERROR: Contact name too short.');
    if (!EMAIL_RE.test(businessEmail)) throw new Error('VALIDATION_ERROR: Valid business email required.');
    if (!URL_RE.test(website)) throw new Error('VALIDATION_ERROR: Valid website URL required.');

    const estimatedVolume = Number(payload.estimatedVolume || 0);
    const ref = adminDb.collection('partner_applications').doc();
    
    const applicationData = {
      id: ref.id,
      type,
      companyName,
      contactName,
      businessEmail,
      website,
      useCase: String(payload.useCase || '').slice(0, 1000),
      estimatedVolume,
      jurisdictions: Array.isArray(payload.jurisdictions) ? payload.jurisdictions.slice(0, 50) : [],
      status: 'pending_verification',
      emailVerified: false,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      statusHistory: [{
        status: 'pending_verification',
        timestamp: FieldValue.serverTimestamp(),
        reason: 'Initial submission'
      }]
    };

    await ref.set(applicationData);

    // Phase A Integration: Log a corresponding lead for the Sales Desk
    await logLeadInternal({
      category: type === 'institutional' ? 'institutional' : (type === 'api' ? 'api' : 'widget'),
      companyName,
      contactName,
      email: businessEmail,
      website,
      description: applicationData.useCase,
      source: 'website_application',
      sourceReference: ref.id
    });
    
    return { success: true, applicationId: ref.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Atomic Sandbox Credential Issuance.
 */
export async function issueSandboxCredentials(sessionToken: string, payload: {
  agencyId: string;
  type: 'api' | 'widget';
  idempotencyKey: string;
}) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const { agencyId, type, idempotencyKey } = payload;
    const idempotencyId = `ISSUE_SBX_${agencyId}_${idempotencyKey}`;
    
    return await adminDb.runTransaction(async (transaction) => {
      const idemRef = adminDb.collection('idempotency_keys').doc(idempotencyId);
      const idemSnap = await transaction.get(idemRef);
      if (idemSnap.exists) throw new Error('VALIDATION_ERROR: Request already processed.');

      const rawSecret = crypto.randomBytes(16).toString('hex');
      const keyHash = crypto.createHash('sha256').update(rawSecret).digest('hex');
      const keyPrefix = crypto.randomBytes(8).toString('hex');

      const widgetRef = adminDb.collection('agencyWidgets').doc();
      transaction.set(widgetRef, {
        id: widgetRef.id,
        agencyId,
        credentialType: type,
        environment: 'sandbox',
        productionApproved: false,
        keyPrefix,
        keyHash,
        status: 'active',
        monthlyQuota: 500,
        createdBy: adminUid,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
      transaction.set(idemRef, { used: true, createdAt: FieldValue.serverTimestamp() });

      return { success: true, widgetPublicId: keyPrefix, widgetSecret: rawSecret };
    });
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    return await adminDb.runTransaction(async (transaction) => {
      const ref = adminDb.collection('agencyWidgets').doc(widgetId);
      const snap = await transaction.get(ref);
      if (!snap.exists || snap.data()?.status !== 'active') throw new Error('VALIDATION_ERROR');

      transaction.update(ref, { status: 'revoked', updatedAt: FieldValue.serverTimestamp(), revokedBy: adminUid });
      const rawSecret = crypto.randomBytes(16).toString('hex');
      const keyHash = crypto.createHash('sha256').update(rawSecret).digest('hex');
      const keyPrefix = crypto.randomBytes(8).toString('hex');
      const newRef = adminDb.collection('agencyWidgets').doc();
      
      transaction.set(newRef, {
        ...snap.data(),
        id: newRef.id,
        keyPrefix,
        keyHash,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
      return { success: true, widgetPublicId: keyPrefix, widgetSecret: rawSecret };
    });
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function revokeAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    await adminDb.collection('agencyWidgets').doc(widgetId).update({ status: 'revoked', revokedBy: adminUid, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function createInvitation(sessionToken: string, payload: { agencyId: string; email: string; role: 'agency_owner' | 'agency_staff'; }) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const email = String(payload?.email ?? '').trim().toLowerCase();
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    await adminDb.collection('invitations').doc(tokenHash).set({
      id: tokenHash, agencyId: payload.agencyId, email, role: payload.role, status: 'pending',
      expiresAt: Timestamp.fromMillis(Date.now() + 24 * 3600000), invitedBy: adminUid, createdAt: FieldValue.serverTimestamp()
    });
    return { success: true, rawToken }; 
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function validateInvitationToken(rawToken: string) {
  try {
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const inviteSnap = await adminDb.collection('invitations').doc(tokenHash).get();
    if (!inviteSnap.exists || inviteSnap.data()?.status !== 'pending') return { isValid: false };
    const data = inviteSnap.data()!;
    const agencySnap = await adminDb.collection('agencies').doc(data.agencyId).get();
    return { isValid: true, email: data.email, role: data.role, agencyName: agencySnap.data()?.name || 'Partner' };
  } catch { return { isValid: false }; }
}

export async function acceptInvitation(sessionToken: string, rawToken: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const authUser = await adminAuth.getUser(decoded.uid);
    if (!authUser.emailVerified) throw new Error('UNAUTHORIZED');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const result = await adminDb.runTransaction(async (transaction) => {
      const inviteRef = adminDb.collection('invitations').doc(tokenHash);
      const inviteSnap = await transaction.get(inviteRef);
      if (!inviteSnap.exists || inviteSnap.data()?.status !== 'pending') throw new Error('VALIDATION_ERROR');
      if (inviteSnap.data()!.email !== authUser.email?.toLowerCase()) throw new Error('UNAUTHORIZED');
      
      const userRef = adminDb.collection('users').doc(decoded.uid);
      transaction.set(userRef, { uid: decoded.uid, email: authUser.email, role: inviteSnap.data()!.role, agencyId: inviteSnap.data()!.agencyId, status: 'active', claimsSynced: false, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
      transaction.update(inviteRef, { status: 'accepted', acceptedBy: decoded.uid, acceptedAt: FieldValue.serverTimestamp() });
      return { uid: decoded.uid };
    });
    await syncUserClaims(result.uid);
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function syncUserClaims(uid: string) {
  try {
    const userDoc = await adminDb.collection('users').doc(uid).get();
    const data = userDoc.data()!;
    const authUser = await adminAuth.getUser(uid);
    await adminAuth.setCustomUserClaims(uid, { ...authUser.customClaims, agencyId: data.agencyId, role: data.role });
    await adminDb.collection('users').doc(uid).update({ claimsSynced: true, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: 'SYNC_FAILED' }; }
}

export async function revokeInvitation(sessionToken: string, invitationId: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('invitations').doc(invitationId).update({ status: 'revoked', updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function createAgencyUser(sessionToken: string, payload: { email: string; role: 'admin' }) {
  try {
    await requireAdmin(sessionToken);
    const email = String(payload?.email ?? '').trim().toLowerCase();
    const uid = (await adminAuth.createUser({ email })).uid;
    await adminAuth.setCustomUserClaims(uid, { role: 'admin' });
    await adminDb.collection('users').doc(uid).set({ uid, email, role: 'admin', agencyId: null, status: 'active', claimsSynced: true, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return { success: true, uid };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function updateApplicationStatus(sessionToken: string, applicationId: string, newStatus: string, reason: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    await adminDb.collection('partner_applications').doc(applicationId).update({
      status: newStatus,
      updatedAt: FieldValue.serverTimestamp(),
      statusHistory: FieldValue.arrayUnion({ status: newStatus, timestamp: Timestamp.now(), actor: adminUid, reason })
    });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function promoteToAgency(sessionToken: string, applicationId: string, reason: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    return await adminDb.runTransaction(async (transaction) => {
      const appRef = adminDb.collection('partner_applications').doc(applicationId);
      const appSnap = await transaction.get(appRef);
      if (!appSnap.exists || appSnap.data()?.status !== 'qualified') throw new Error('VALIDATION_ERROR');
      const agencyId = `AG_${applicationId}`;
      transaction.set(adminDb.collection('agencies').doc(agencyId), { id: agencyId, applicationId, name: appSnap.data()!.companyName, contactEmail: appSnap.data()!.businessEmail, commissionRate: 0.1, status: 'pending_review', allowedDomains: [], createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(), promotedBy: adminUid });
      transaction.update(appRef, { status: 'promoted', promotedAgencyId: agencyId, updatedAt: FieldValue.serverTimestamp(), statusHistory: FieldValue.arrayUnion({ status: 'promoted', timestamp: Timestamp.now(), actor: adminUid, reason }) });
      return { success: true, agencyId };
    });
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function updateAgencyDomains(sessionToken: string, agencyId: string, domains: string[]) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('agencies').doc(agencyId).update({ allowedDomains: domains, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('agencies').doc(agencyId).update({ status: 'active', commissionRate, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function suspendAgency(sessionToken: string, agencyId: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('agencies').doc(agencyId).update({ status: 'suspended', updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function createSupportRequest(sessionToken: string, payload: any) {
  try {
    const { user } = await requireActiveUser(sessionToken);
    const ref = adminDb.collection('support_requests').doc();
    await ref.set({ id: ref.id, ...payload, agencyId: user.agencyId, status: 'open', createdAt: FieldValue.serverTimestamp() });
    return { success: true, requestId: ref.id };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function updateSupportRequestStatus(sessionToken: string, requestId: string, status: string, notes: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    await adminDb.collection('support_requests').doc(requestId).update({ status, resolutionNotes: notes, resolvedBy: adminUid, updatedAt: FieldValue.serverTimestamp() });
    return { success: true };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function createInstitutionalInquiry(sessionToken: string, payload: any) {
  try {
    const { user } = await requireActiveUser(sessionToken);
    const ref = adminDb.collection('institutional_inquiries').doc();
    await ref.set({ id: ref.id, ...payload, agencyId: user.agencyId, status: 'pending', createdAt: FieldValue.serverTimestamp() });
    return { success: true, inquiryId: ref.id };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}
