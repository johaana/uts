
'use server';

/**
 * @fileOverview Utsavs Management Server Actions (Enterprise Edition)
 * Implements hardened payout, refund, and support automation.
 */

import { adminDb, verifySession, getAuthoritativeUser, adminAuth } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { generateWidgetKey } from '@/lib/server/widget-auth';
import { cancelAsegoPolicy } from '@/app/international-insurance/actions';
import { getOperationalImpact } from '@/lib/operational/adapter';

/**
 * Global Planning Hub: Queries the deterministic engine for any date/place.
 */
export async function queryFutureIntel(sessionToken: string, payload: {
  countryCode: string,
  date: string,
  purpose: 'travel' | 'business' | 'study'
}) {
  await verifySession(sessionToken); // Standard auth check
  return getOperationalImpact({
    destination: payload.countryCode,
    startDate: payload.date,
    endDate: payload.date,
    purpose: payload.purpose
  });
}

/**
 * Admin: Records a commission payout to an agency.
 */
export async function recordPayout(sessionToken: string, payload: {
  transactionIds: string[],
  payoutRef: string
}) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    const batch = adminDb.batch();
    let totalAmount = 0;
    let targetAgencyId = "";

    for (const txId of payload.transactionIds) {
      const ref = adminDb.collection('policy_ledger').doc(txId);
      const snap = await ref.get();
      if (!snap.exists) continue;
      
      const data = snap.data()!;
      if (data.payoutStatus === 'paid') continue;

      targetAgencyId = data.agencyId;
      totalAmount += (data.commissionAmount || 0);

      batch.update(ref, {
        payoutStatus: 'paid',
        payoutId: payload.payoutRef,
        payoutDate: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
    }

    if (targetAgencyId) {
      const agencyRef = adminDb.collection('agencies').doc(targetAgencyId);
      batch.update(agencyRef, {
        totalCommissionPaid: FieldValue.increment(totalAmount),
        updatedAt: FieldValue.serverTimestamp()
      });
    }

    await batch.commit();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Creates a support request (Claim, Refund, or Amendment)
 */
export async function createSupportRequest(sessionToken: string, payload: { 
  policyNumber: string, 
  type: 'refund' | 'claim' | 'amendment',
  subject: string,
  message: string,
  attachments?: string[]
}) {
  try {
    const decoded = await verifySession(sessionToken);
    const user = await getAuthoritativeUser(decoded.uid);
    
    const policySnap = await adminDb.collection('policy_ledger')
      .where('policyNumber', '==', payload.policyNumber)
      .limit(1)
      .get();
    
    if (policySnap.empty) throw new Error("Policy not found.");
    const policyDoc = policySnap.docs[0];
    const policyData = policyDoc.data();
    
    if (user.role !== 'admin' && policyData.agencyId !== user.agencyId) {
      throw new Error("UNAUTHORIZED: Access restricted to agency of record.");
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
      attachments: payload.attachments || [],
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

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
 * Admin: Processes support request and triggers automation where applicable.
 */
export async function updateSupportRequestStatus(sessionToken: string, requestId: string, newStatus: 'resolved' | 'rejected' | 'in_review' | 'action_required', notes: string) {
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

    // Automation: If Refund is Approved, call Asego and update ledger
    if (requestData.type === 'refund' && newStatus === 'resolved') {
      const policySnap = await adminDb.collection('policy_ledger')
        .where('policyNumber', '==', requestData.policyNumber)
        .limit(1)
        .get();
      
      if (!policySnap.empty) {
        const policyDoc = policySnap.docs[0];
        const policyData = policyDoc.data();
        
        // Call Asego Cancel API (Simulated if in UAT/Debug)
        try {
          const asegoRes = await cancelAsegoPolicy(requestData.policyNumber, {
            partnerId: process.env.UTSAVS_PARTNER_ID!,
            sign: process.env.UTSAVS_SIGN!,
            reference: process.env.UTSAVS_REFERENCE!
          });

          if (asegoRes.success) {
            await policyDoc.ref.update({ 
              status: 'refunded',
              refundAmount: policyData.premiumAmount, // Full refund assumed for prototype
              payoutStatus: 'n_a', // Commission reversed
              updatedAt: FieldValue.serverTimestamp()
            });
          }
        } catch (e) {
          console.error("Asego Cancellation Failed:", e);
        }
      }
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Enterprise: Generates a claim package summary for one-click download.
 */
export async function generateClaimBundle(sessionToken: string, requestId: string) {
    await verifySession(sessionToken);
    const requestRef = adminDb.collection('support_requests').doc(requestId);
    const snap = await requestRef.get();
    if (!snap.exists) throw new Error("Request not found.");
    
    const data = snap.data()!;
    const policySnap = await adminDb.collection('policy_ledger').where('policyNumber', '==', data.policyNumber).limit(1).get();
    const policy = policySnap.empty ? null : policySnap.docs[0].data();

    // In a real app, this might generate a PDF or Zip.
    // For the prototype, we return a structured bundle for the UI to display.
    return {
        bundleId: `BUNDLE-${requestId.substring(0,6).toUpperCase()}`,
        request: data,
        policy,
        generatedAt: new Date().toISOString()
    };
}

export async function requestAgencyOnboarding(sessionToken: string, payload: { name: string, email: string }) {
  try {
    const agencyRef = adminDb.collection('agencies').doc();
    await agencyRef.set({
      id: agencyRef.id,
      name: payload.name.trim(),
      contactEmail: payload.email.trim().toLowerCase(),
      status: 'pending_review',
      commissionRate: null,
      allowedDomains: [],
      totalCommissionPaid: 0,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true, agencyId: agencyRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateAgencyBranding(sessionToken: string, agencyId: string, hexColor: string) {
    await verifySession(sessionToken);
    await adminDb.collection('agencies').doc(agencyId).update({
        brandColor: hexColor,
        updatedAt: FieldValue.serverTimestamp()
    });
    return { success: true };
}

export async function updateAgencyDomains(sessionToken: string, agencyId: string, domains: string[]) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");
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

export async function approveAgency(sessionToken: string, agencyId: string, commissionRate: number) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    if (typeof commissionRate !== 'number' || commissionRate < 0 || commissionRate > 1) {
      throw new Error("VALIDATION_ERROR: Invalid commission rate.");
    }

    await adminDb.collection('agencies').doc(agencyId).update({
      status: 'active',
      commissionRate: Number(commissionRate.toFixed(4)),
      updatedAt: FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function suspendAgency(sessionToken: string, agencyId: string) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin') throw new Error("UNAUTHORIZED");

    await adminDb.collection('agencies').doc(agencyId).update({
      status: 'suspended',
      updatedAt: FieldValue.serverTimestamp()
    });

    const usersSnap = await adminDb.collection('users').where('agencyId', '==', agencyId).get();
    const revokes = usersSnap.docs.map(u => adminAuth.revokeRefreshTokens(u.id));
    await Promise.all(revokes);

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createAgencyUser(sessionToken: string, payload: { email: string, agencyId: string, role: 'agency_staff' | 'agency_owner' | 'admin' }) {
  try {
    const decoded = await verifySession(sessionToken);
    const adminUser = await getAuthoritativeUser(decoded.uid);
    if (adminUser.role !== 'admin' && adminUser.role !== 'agency_owner') throw new Error("UNAUTHORIZED");

    const normalizedEmail = String(payload.email || "").trim().toLowerCase();

    if (payload.role !== 'admin') {
      const agencySnap = await adminDb.collection('agencies').doc(payload.agencyId).get();
      if (!agencySnap.exists || agencySnap.data()?.status !== 'active') {
        throw new Error("VALIDATION_ERROR: Target agency is not active.");
      }
    }

    let authUser;
    try {
      authUser = await adminAuth.getUserByEmail(normalizedEmail);
    } catch {
      authUser = await adminAuth.createUser({ email: normalizedEmail });
    }

    const claims: any = { role: payload.role };
    if (payload.role !== 'admin') {
      claims.agencyId = payload.agencyId;
    }
    
    await adminAuth.setCustomUserClaims(authUser.uid, claims);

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
