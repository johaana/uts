
'use server';

/**
 * @fileOverview Utsavs Management Server Actions (Hardened)
 */

import { adminDb, verifySession, getAuthoritativeUser, adminAuth } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { generateWidgetKey } from '@/lib/server/widget-auth';

/**
 * Creates a support request (Claim, Refund, or Amendment)
 */
export async function createSupportRequest(sessionToken: string, payload: { 
  policyNumber: string, 
  type: 'refund' | 'claim' | 'amendment',
  subject: string,
  message: string
}) {
  try {
    const decoded = await verifySession(sessionToken);
    const user = await getAuthoritativeUser(decoded.uid);
    
    // Verify policy belongs to agency
    const policySnap = await adminDb.collection('policy_ledger')
      .where('policyNumber', '==', payload.policyNumber)
      .limit(1)
      .get();
    
    if (policySnap.empty) throw new Error("Policy not found.");
    const policyDoc = policySnap.docs[0];
    const policyData = policyDoc.data();
    
    if (user.role !== 'admin' && policyData.agencyId !== user.agencyId) {
      throw new Error("UNAUTHORIZED: You can only request service for your own policies.");
    }

    const requestRef = adminDb.collection('support_requests').doc();
    await requestRef.set({
      id: requestRef.id,
      policyNumber: payload.policyNumber,
      agencyId: policyData.agencyId,
      requestedBy: decoded.uid,
      type: payload.type,
      status: 'open',
      subject: payload.subject,
      message: payload.message,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    // Update policy status to reflect the active request
    const statusMap: Record<string, string> = {
      'refund': 'refund_pending',
      'claim': 'claim_filed',
      'amendment': 'amendment_requested'
    };
    
    await policyDoc.ref.update({ 
      status: statusMap[payload.type] || policyData.status,
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, requestId: requestRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Resolves or Rejects a support request.
 */
export async function updateSupportRequestStatus(sessionToken: string, requestId: string, newStatus: 'resolved' | 'rejected', notes: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    const requestRef = adminDb.collection('support_requests').doc(requestId);
    const snap = await requestRef.get();
    if (!snap.exists) throw new Error("Request not found.");
    
    const requestData = snap.data()!;

    await requestRef.update({
      status: newStatus,
      resolutionNotes: notes,
      resolvedBy: decoded.uid,
      updatedAt: FieldValue.serverTimestamp()
    });

    // If it was a refund and was resolved, finalize the policy status
    if (requestData.type === 'refund' && newStatus === 'resolved') {
      const policySnap = await adminDb.collection('policy_ledger')
        .where('policyNumber', '==', requestData.policyNumber)
        .limit(1)
        .get();
      if (!policySnap.empty) {
        await policySnap.docs[0].ref.update({ status: 'refunded' });
      }
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Authenticated user initiates onboarding request.
 */
export async function requestAgencyOnboarding(sessionToken: string, payload: { name: string, email: string }) {
  try {
    const decoded = await verifySession(sessionToken);
    const email = String(payload.email || "").trim().toLowerCase();
    
    if (!payload.name.trim() || !email) throw new Error("VALIDATION_ERROR: Name and Email are required.");
    if (!email.includes('@')) throw new Error("VALIDATION_ERROR: Invalid email format.");
    
    const agencyRef = adminDb.collection('agencies').doc();
    const agencyId = agencyRef.id;

    await agencyRef.set({
      id: agencyId,
      name: payload.name.trim(),
      contactEmail: email,
      status: 'pending_review',
      commissionRate: null,
      allowedDomains: [],
      requestedBy: decoded.uid,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, agencyId };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Updates the allowed domains for an agency.
 */
export async function updateAgencyDomains(sessionToken: string, agencyId: string, domains: string[]) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    // Normalize: lowercase and trim
    const cleanDomains = domains.map(d => d.trim().toLowerCase()).filter(Boolean);

    await adminDb.collection('agencies').doc(agencyId).update({
      allowedDomains: cleanDomains,
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Approves a pending agency.
 */
export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    if (typeof commissionRate !== 'number' || !Number.isFinite(commissionRate) || commissionRate < 0 || commissionRate > 1) {
      throw new Error("VALIDATION_ERROR: Invalid commission rate.");
    }

    const agencyRef = adminDb.collection('agencies').doc(agencyId);
    const snap = await agencyRef.get();
    
    if (!snap.exists) throw new Error("VALIDATION_ERROR: Agency not found.");
    if (snap.data()?.status !== 'pending_review') throw new Error("VALIDATION_ERROR: Agency status must be pending_review.");

    await agencyRef.update({
      status: 'active',
      commissionRate: Number(commissionRate.toFixed(4)),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Suspends an agency and revokes all user sessions.
 */
export async function suspendAgency(sessionToken: string, agencyId: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    // 1. Mark Agency Suspended
    await adminDb.collection('agencies').doc(agencyId).update({
      status: 'suspended',
      updatedAt: FieldValue.serverTimestamp()
    });

    // 2. Revoke Sessions for all agency users
    const usersSnap = await adminDb.collection('users').where('agencyId', '==', agencyId).get();
    const revokes = usersSnap.docs.map(u => adminAuth.revokeRefreshTokens(u.id));
    await Promise.all(revokes);

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Maps a Firebase user to an agency and assigns Custom Claims.
 */
export async function createAgencyUser(sessionToken: string, payload: { email: string, agencyId: string, role: 'agency_staff' | 'admin' }) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    const normalizedEmail = String(payload.email || "").trim().toLowerCase();

    // 1. Validate Agency Link
    if (payload.role !== 'admin') {
      if (!payload.agencyId) throw new Error("VALIDATION_ERROR: Agency ID required for staff.");
      const agencySnap = await adminDb.collection('agencies').doc(payload.agencyId).get();
      if (!agencySnap.exists || agencySnap.data()?.status !== 'active') {
        throw new Error("VALIDATION_ERROR: Target agency is not active.");
      }
    }

    // 2. Resolve Auth Identity
    let authUser;
    try {
      authUser = await adminAuth.getUserByEmail(normalizedEmail);
    } catch {
      authUser = await adminAuth.createUser({ email: normalizedEmail });
    }

    // 3. Set Authoritative Claims
    const claims: any = { role: payload.role };
    if (payload.role !== 'admin') {
      claims.agencyId = payload.agencyId;
    }
    
    await adminAuth.setCustomUserClaims(authUser.uid, claims);

    // 4. Create/Update authoritative identity document
    await adminDb.collection('users').doc(authUser.uid).set({
      uid: authUser.uid,
      email: normalizedEmail,
      role: payload.role,
      agencyId: payload.role === 'admin' ? null : payload.agencyId,
      status: 'active',
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });

    return { success: true, uid: authUser.uid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Creates a new widget credential for an agency.
 */
export async function createAgencyWidget(sessionToken: string, agencyId: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    const { rawKey, keyPrefix, keyHash } = generateWidgetKey(agencyId);
    
    const widgetRef = adminDb.collection('agencyWidgets').doc();
    await widgetRef.set({
      id: widgetRef.id,
      agencyId,
      status: 'active',
      keyPrefix,
      keyHash,
      createdBy: decoded.uid,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, rawKey };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Rotates a widget key.
 */
export async function rotateAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    const widgetRef = adminDb.collection('agencyWidgets').doc(widgetId);
    const snap = await widgetRef.get();
    if (!snap.exists) throw new Error("Widget not found.");

    const { agencyId } = snap.data()!;
    const { rawKey, keyPrefix, keyHash } = generateWidgetKey(agencyId);

    await widgetRef.update({
      keyPrefix,
      keyHash,
      status: 'active',
      updatedAt: FieldValue.serverTimestamp(),
      rotatedAt: FieldValue.serverTimestamp(),
      rotatedBy: decoded.uid
    });

    return { success: true, rawKey };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Revokes a widget credential.
 */
export async function revokeAgencyWidget(sessionToken: string, widgetId: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    await adminDb.collection('agencyWidgets').doc(widgetId).update({
      status: 'revoked',
      revokedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
