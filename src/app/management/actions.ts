
'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Hardened for Module 2E.3: Atomic credential issuance, rotation, and revocation.
 */

import { adminDb, adminAuth, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { generateWidgetKey } from '@/lib/server/widget-auth';
import { normalizeAllowedHost } from '@/lib/hostname';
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
 * Atomic Sandbox Credential Issuance.
 * Hardened for Module 2E.3: Uses idempotencyId to prevent duplicate creation.
 */
export async function issueSandboxCredentials(sessionToken: string, payload: {
  agencyId: string;
  type: 'api' | 'widget';
  idempotencyKey: string;
}) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const { agencyId, type, idempotencyKey } = payload;

    if (!['api', 'widget'].includes(type)) throw new Error('VALIDATION_ERROR: Invalid type.');

    // Composite key ensures idempotency is scoped to this specific intent
    const idempotencyId = `ISSUE_SBX_${agencyId}_${idempotencyKey}`;
    
    return await adminDb.runTransaction(async (transaction) => {
      const idemRef = adminDb.collection('idempotency_keys').doc(idempotencyId);
      const idemSnap = await transaction.get(idemRef);
      if (idemSnap.exists) {
        throw new Error('VALIDATION_ERROR: Request already processed.');
      }

      const agencyRef = adminDb.collection('agencies').doc(agencyId);
      const agencySnap = await transaction.get(agencyRef);
      if (!agencySnap.exists) throw new Error('NOT_FOUND: Agency not found.');

      // Generate secure 32-byte secret
      const rawSecret = crypto.randomBytes(16).toString('hex');
      const keyHash = crypto.createHash('sha256').update(rawSecret).digest('hex');
      const keyPrefix = crypto.randomBytes(8).toString('hex');

      const widgetRef = adminDb.collection('agencyWidgets').doc();
      const expiresAt = Timestamp.fromMillis(Date.now() + 30 * 24 * 3600000); // 30 Day Sandbox TTL

      const credentialData = {
        id: widgetRef.id,
        agencyId,
        credentialType: type,
        environment: 'sandbox',
        productionApproved: false, // EXPLICIT FAIL-CLOSED
        keyPrefix,
        keyHash,
        status: 'active',
        expiresAt,
        monthlyQuota: 500,
        allowedJurisdictions: ['IN', 'US'], // Restricted sandbox scope
        createdBy: adminUid,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        idempotencyKey: idempotencyId
      };

      transaction.set(widgetRef, credentialData);
      transaction.set(idemRef, { used: true, createdAt: FieldValue.serverTimestamp() });

      return { 
        success: true, 
        widgetPublicId: keyPrefix, 
        widgetSecret: rawSecret, // RETURNED EXACTLY ONCE
        credentialId: widgetRef.id
      };
    });
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Atomic Credential Rotation.
 * Hardened for Module 2E.3: Revokes old and creates new in a single transaction.
 */
export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    
    return await adminDb.runTransaction(async (transaction) => {
      const ref = adminDb.collection('agencyWidgets').doc(widgetId);
      const snap = await transaction.get(ref);

      if (!snap.exists) throw new Error('NOT_FOUND');
      const data = snap.data()!;
      if (data.status !== 'active') throw new Error('VALIDATION_ERROR: Cannot rotate inactive credential.');

      // 1. Revoke Old
      transaction.update(ref, {
        status: 'revoked',
        updatedAt: FieldValue.serverTimestamp(),
        revokedBy: adminUid,
        revokedAt: FieldValue.serverTimestamp()
      });

      // 2. Generate New Keypair
      const rawSecret = crypto.randomBytes(16).toString('hex');
      const keyHash = crypto.createHash('sha256').update(rawSecret).digest('hex');
      const keyPrefix = crypto.randomBytes(8).toString('hex');

      const newRef = adminDb.collection('agencyWidgets').doc();
      const newData = {
        ...data,
        id: newRef.id,
        keyPrefix,
        keyHash,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        createdBy: adminUid,
        rotatedFrom: widgetId,
        loads: {} // RESET USAGE ON ROTATION
      };

      transaction.set(newRef, newData);

      return { 
        success: true, 
        widgetPublicId: keyPrefix, 
        widgetSecret: rawSecret 
      };
    });
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function revokeAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    await adminDb.collection('agencyWidgets').doc(widgetId).update({
      status: 'revoked',
      revokedBy: adminUid,
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function createInvitation(sessionToken: string, payload: {
  agencyId: string;
  email: string;
  role: 'agency_owner' | 'agency_staff';
}) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const email = String(payload?.email ?? '').trim().toLowerCase();
    
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Invalid email.');
    if (!['agency_owner', 'agency_staff'].includes(payload.role)) throw new Error('VALIDATION_ERROR: Invalid role.');

    const agencySnap = await adminDb.collection('agencies').doc(payload.agencyId).get();
    if (!agencySnap.exists || agencySnap.data()?.status === 'suspended') {
      throw new Error('VALIDATION_ERROR: Target agency is unavailable.');
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    
    const inviteRef = adminDb.collection('invitations').doc(tokenHash);
    await inviteRef.set({
      id: tokenHash,
      agencyId: payload.agencyId,
      email,
      role: payload.role,
      status: 'pending',
      expiresAt: Timestamp.fromMillis(Date.now() + 24 * 3600000),
      invitedBy: adminUid,
      createdAt: FieldValue.serverTimestamp()
    });

    return { success: true, rawToken }; 
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function validateInvitationToken(rawToken: string) {
  try {
    if (!/^[0-9a-f]{64}$/.test(rawToken)) return { isValid: false };

    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const inviteSnap = await adminDb.collection('invitations').doc(tokenHash).get();

    if (!inviteSnap.exists) return { isValid: false };
    const data = inviteSnap.data()!;

    if (data.status !== 'pending' || data.expiresAt.toDate() < new Date()) {
      return { isValid: false, status: data.status === 'pending' ? 'expired' : data.status };
    }

    const agencySnap = await adminDb.collection('agencies').doc(data.agencyId).get();
    return {
      isValid: true,
      email: data.email,
      role: data.role,
      agencyName: agencySnap.data()?.name || 'Partner'
    };
  } catch {
    return { isValid: false };
  }
}

export async function acceptInvitation(sessionToken: string, rawToken: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const authUser = await adminAuth.getUser(decoded.uid);

    if (!authUser.emailVerified) throw new Error('UNAUTHORIZED: Email verification required.');
    
    const authEmail = String(authUser.email ?? '').toLowerCase();
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

    const result = await adminDb.runTransaction(async (transaction) => {
      const inviteRef = adminDb.collection('invitations').doc(tokenHash);
      const inviteSnap = await transaction.get(inviteRef);

      if (!inviteSnap.exists) throw new Error('NOT_FOUND');
      const inviteData = inviteSnap.data()!;

      if (inviteData.status !== 'pending' || inviteData.expiresAt.toDate() < new Date()) {
        throw new Error('VALIDATION_ERROR: Invitation is no longer valid.');
      }

      if (inviteData.email !== authEmail) {
        throw new Error('UNAUTHORIZED: This invitation was issued to a different address.');
      }

      const userRef = adminDb.collection('users').doc(decoded.uid);
      const userSnap = await transaction.get(userRef);
      
      if (userSnap.exists && userSnap.data()?.agencyId) {
        throw new Error('VALIDATION_ERROR: Your account is already linked to an agency.');
      }

      transaction.set(userRef, {
        uid: decoded.uid,
        email: authEmail,
        role: inviteData.role,
        agencyId: inviteData.agencyId,
        status: 'active',
        claimsSynced: false,
        updatedAt: FieldValue.serverTimestamp()
      }, { merge: true });

      transaction.update(inviteRef, {
        status: 'accepted',
        acceptedBy: decoded.uid,
        acceptedAt: FieldValue.serverTimestamp()
      });

      return { success: true, uid: decoded.uid, agencyId: inviteData.agencyId, role: inviteData.role };
    });

    await syncUserClaims(result.uid);

    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function syncUserClaims(uid: string) {
  try {
    const userDoc = await adminDb.collection('users').doc(uid).get();
    if (!userDoc.exists) throw new Error('NOT_FOUND');
    const data = userDoc.data()!;

    if (!data.agencyId || !data.role) throw new Error('VALIDATION_ERROR');

    const authUser = await adminAuth.getUser(uid);
    const existingClaims = authUser.customClaims || {};

    await adminAuth.setCustomUserClaims(uid, {
      ...existingClaims,
      agencyId: data.agencyId,
      role: data.role
    });

    await adminDb.collection('users').doc(uid).update({
      claimsSynced: true,
      lastSyncError: null,
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error: any) {
    await adminDb.collection('users').doc(uid).update({
      claimsSynced: false,
      lastSyncError: String(error?.message || 'Sync failed'),
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: false, error: 'SYNC_FAILED' };
  }
}

export async function revokeInvitation(sessionToken: string, invitationId: string) {
  try {
    await requireAdmin(sessionToken);
    await adminDb.collection('invitations').doc(invitationId).update({
      status: 'revoked',
      updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function createAgencyUser(sessionToken: string, payload: { email: string; role: 'admin' }) {
  try {
    await requireAdmin(sessionToken);
    const email = String(payload?.email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Valid email required.');
    if (payload.role !== 'admin') throw new Error('UNAUTHORIZED: Use the invitation flow for agency users.');
    
    let uid: string;
    try { 
      uid = (await adminAuth.getUserByEmail(email)).uid; 
    } catch { 
      uid = (await adminAuth.createUser({ email })).uid; 
    }
    
    const authUser = await adminAuth.getUser(uid);
    await adminAuth.setCustomUserClaims(uid, { ...authUser.customClaims, role: 'admin' });
    
    await adminDb.collection('users').doc(uid).set({ 
      uid, 
      email, 
      role: 'admin', 
      agencyId: null, 
      status: 'active', 
      claimsSynced: true,
      updatedAt: FieldValue.serverTimestamp() 
    }, { merge: true });

    return { success: true, uid };
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}

export async function updateApplicationStatus(
  sessionToken: string,
  applicationId: string,
  newStatus: 'pending_review' | 'contacted' | 'more_information_required' | 'qualified' | 'rejected',
  reason: string
) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const ref = adminDb.collection('partner_applications').doc(applicationId);
    const snap = await ref.get();

    if (!snap.exists) throw new Error('NOT_FOUND: Application not found.');
    const currentData = snap.data()!;

    if (newStatus === 'pending_review' && !currentData.emailVerified) {
      throw new Error('VALIDATION_ERROR: Cannot move to review until email is verified.');
    }

    const historyEntry = {
      status: newStatus,
      timestamp: Timestamp.now(),
      actor: adminUid,
      reason: reason.trim() || 'Status updated by administrator'
    };

    await ref.update({
      status: newStatus,
      updatedAt: FieldValue.serverTimestamp(),
      statusHistory: FieldValue.arrayUnion(historyEntry)
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

export async function promoteToAgency(sessionToken: string, applicationId: string, reason: string) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    
    const result = await adminDb.runTransaction(async (transaction) => {
      const appRef = adminDb.collection('partner_applications').doc(applicationId);
      const appSnap = await transaction.get(appRef);

      if (!appSnap.exists) throw new Error('NOT_FOUND: Application not found.');
      const appData = appSnap.data()!;

      if (appData.status !== 'qualified' || !appData.emailVerified) {
        throw new Error('VALIDATION_ERROR: Application must be qualified and email-verified before promotion.');
      }
      if (appData.status === 'promoted' || appData.promotedAgencyId) {
        return { success: true, alreadyPromoted: true, agencyId: appData.promotedAgencyId };
      }

      const agencyId = `AG_${applicationId}`;
      const agencyRef = adminDb.collection('agencies').doc(agencyId);
      const agencySnap = await transaction.get(agencyRef);

      if (agencySnap.exists) {
        transaction.update(appRef, {
          status: 'promoted',
          promotedAgencyId: agencyId,
          updatedAt: FieldValue.serverTimestamp()
        });
        return { success: true, alreadyPromoted: true, agencyId };
      }

      const agencyData = {
        id: agencyId,
        applicationId: applicationId,
        name: appData.companyName,
        contactEmail: appData.businessEmail,
        commissionRate: 0.1,
        status: 'pending_review',
        allowedDomains: [],
        brandColor: '#E8A33D',
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        promotedBy: adminUid
      };

      const historyEntry = {
        status: 'promoted',
        timestamp: Timestamp.now(),
        actor: adminUid,
        reason: reason.trim() || 'Application promoted to Agency'
      };

      transaction.set(agencyRef, agencyData);
      transaction.update(appRef, {
        status: 'promoted',
        promotedAgencyId: agencyId,
        updatedAt: FieldValue.serverTimestamp(),
        statusHistory: FieldValue.arrayUnion(historyEntry)
      });

      return { success: true, agencyId };
    });

    return result;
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

export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    const uid = await requireAdmin(sessionToken);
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
    const uid = await requireAdmin(sessionToken);
    if (!['resolved','rejected','in_review','action_required'].includes(newStatus)) throw new Error('VALIDATION_ERROR');
    if (notes.trim().length < 5) throw new Error('VALIDATION_ERROR: Note too short.');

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

export async function createInstitutionalInquiry(sessionToken: string, payload: {
  title: string;
  type: 'student_cohort' | 'corporate_mice' | 'sports_tour' | 'major_event';
  rowCount: number;
  manifestFormat: 'csv' | 'json' | 'xls' | 'other';
}) {
  try {
    const { uid, user } = await requireActiveUser(sessionToken);
    if (!user.agencyId) throw new Error('UNAUTHORIZED');

    const { title: rawTitle, type, rowCount, manifestFormat } = payload;
    const title = String(rawTitle ?? '').trim();

    if (title.length < 2 || title.length > 120) throw new Error('VALIDATION_ERROR: Invalid title length.');
    if (!['student_cohort', 'corporate_mice', 'sports_tour', 'major_event'].includes(type)) {
      throw new Error('VALIDATION_ERROR: Invalid inquiry type.');
    }
    
    if (!Number.isInteger(rowCount) || rowCount < 1 || rowCount > 100000) {
      throw new Error('VALIDATION_ERROR: Traveller count must be between 1 and 100,000.');
    }

    if (!['csv', 'json', 'xls', 'other'].includes(manifestFormat)) {
      throw new Error('VALIDATION_ERROR: Invalid manifest format.');
    }

    const ref = adminDb.collection('institutional_inquiries').doc();
    await ref.set({
      id: ref.id,
      agencyId: user.agencyId,
      requestedBy: uid,
      title,
      type,
      manifestFormat,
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
    if (!Number.isFinite(estimatedVolume) || estimatedVolume < 0) {
      throw new Error('VALIDATION_ERROR: Volume must be a positive number.');
    }

    const recentSubmissions = await adminDb.collection('partner_applications')
      .where('businessEmail', '==', businessEmail)
      .where('createdAt', '>', Timestamp.fromMillis(Date.now() - 3600000)) 
      .limit(3).get();
    
    if (recentSubmissions.size >= 3) {
      throw new Error('VALIDATION_ERROR: Too many attempts. Please try again later.');
    }

    const emailMatch = await adminDb.collection('partner_applications')
      .where('businessEmail', '==', businessEmail)
      .limit(1).get();
    
    const websiteMatch = await adminDb.collection('partner_applications')
      .where('website', '==', website)
      .limit(1).get();

    const duplicateOfId = !emailMatch.empty ? emailMatch.docs[0].id : (!websiteMatch.empty ? websiteMatch.docs[0].id : null);

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expiresAt = Timestamp.fromMillis(Date.now() + 24 * 3600000); 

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
      verificationTokenHash: tokenHash,
      verificationExpiresAt: expiresAt,
      duplicateOfId,
      statusHistory: [{
        status: 'pending_verification',
        timestamp: FieldValue.serverTimestamp(),
        reason: 'Initial submission'
      }],
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };

    await ref.set(applicationData);
    
    return { success: true, applicationId: ref.id };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}
