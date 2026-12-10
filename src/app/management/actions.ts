'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Hardened commercial engine (Phase 2G.3.3).
 * Implements deterministic idempotency for acknowledgements and notifications.
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import * as crypto from 'crypto';
import { sendCustomerAcknowledgement, sendOwnerNotification, EmailStatus } from '@/lib/server/email-service';

async function requireAdmin(sessionToken: string) {
  const decoded = await verifySession(sessionToken);
  const u = await getAuthoritativeUser(decoded.uid);
  if (u.role !== 'admin' || u.status !== 'active') throw new Error('UNAUTHORIZED');
  return decoded.uid;
}

function safeError(error: any): string {
  const m = String(error?.message ?? '');
  if (/^(UNAUTHORIZED|VALIDATION_ERROR|NOT_ENABLED|NOT_FOUND)/.test(m)) return m;
  console.error('MANAGEMENT_ACTION_FAILURE:', m);
  return 'INTERNAL_ERROR';
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;

/**
 * Internal utility to create a lead in the Sales Desk.
 * Hardened for Phase 2G.3.3: Uses deterministic idempotency keys for Resend.
 */
async function logLeadInternal(payload: {
  category: 'api' | 'technology' | 'widget' | 'agency' | 'tour_operator' | 'corporate' | 'institutional' | 'insurance' | 'other';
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
    const leadId = ref.id;

    const leadData = {
      id: leadId,
      ...payload,
      status: 'new',
      priority: 'medium',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      internalNotes: [],
      nextFollowUp: null,
      emailStatus: {
        customerAcknowledged: 'pending' as EmailStatus,
        ownerNotified: 'pending' as EmailStatus
      }
    };

    // 1. Initial persistence of the lead
    await ref.set(leadData);

    // 2. Await both notifications independently with deterministic idempotency keys
    const results = await Promise.allSettled([
      sendCustomerAcknowledgement(payload.email, payload.contactName, `customer-ack/${leadId}`),
      sendOwnerNotification(payload.category, payload.companyName, payload.description.slice(0, 100), leadId, `owner-notification/${leadId}`)
    ]);

    const updates: any = { updatedAt: FieldValue.serverTimestamp() };
    
    // Process Customer Acknowledgement result
    if (results[0].status === 'fulfilled') {
      updates['emailStatus.customerAcknowledged'] = results[0].value.status;
      if (results[0].value.messageId) updates['emailStatus.customerMessageId'] = results[0].value.messageId;
    } else {
      updates['emailStatus.customerAcknowledged'] = 'failed';
    }

    // Process Owner Notification result
    if (results[1].status === 'fulfilled') {
      updates['emailStatus.ownerNotified'] = results[1].value.status;
      if (results[1].value.messageId) updates['emailStatus.ownerMessageId'] = results[1].value.messageId;
    } else {
      updates['emailStatus.ownerNotified'] = 'failed';
    }

    // 3. Persist final email statuses
    await ref.update(updates);

    return leadId;
  } catch (err) {
    console.error('LEAD_LOGGING_FAILED:', err);
    return null;
  }
}

/**
 * Administrative Email Retry Action (Secure)
 * Uses deterministic idempotency keys to prevent duplicate delivery on retries.
 */
export async function retryLeadEmail(sessionToken: string, leadId: string, type: 'customer' | 'owner') {
  try {
    await requireAdmin(sessionToken);
    
    return await adminDb.runTransaction(async (transaction) => {
      const ref = adminDb.collection('leads').doc(leadId);
      const snap = await transaction.get(ref);
      
      if (!snap.exists) throw new Error('NOT_FOUND');
      const data = snap.data()!;
      
      const statusField = type === 'customer' ? 'customerAcknowledged' : 'ownerNotified';
      const currentStatus = data.emailStatus?.[statusField];

      // Local idempotency: Do not resend if already marked as sent in our DB
      if (currentStatus === 'sent') {
        return { success: true, status: 'already_sent' };
      }

      transaction.update(ref, { 
        [`emailStatus.${statusField}`]: 'pending',
        updatedAt: FieldValue.serverTimestamp() 
      });

      // Prepare deterministic key
      const idempotencyKey = type === 'customer' 
        ? `customer-ack/${leadId}`
        : `owner-notification/${leadId}`;

      // Perform send after transaction success (non-blocking)
      const sendPromise = type === 'customer' 
        ? sendCustomerAcknowledgement(data.email, data.contactName, idempotencyKey)
        : sendOwnerNotification(data.category, data.companyName, data.description.slice(0, 100), leadId, idempotencyKey);

      sendPromise.then(async (res) => {
        const finalUpdates: any = { 
          [`emailStatus.${statusField}`]: res.status,
          updatedAt: FieldValue.serverTimestamp()
        };
        if (res.messageId) finalUpdates[`emailStatus.${type}MessageId`] = res.messageId;
        await ref.update(finalUpdates);
      }).catch(err => {
        console.error('RETRY_SEND_EXCEPTION:', err);
        ref.update({ [`emailStatus.${statusField}`]: 'failed' }).catch(() => {});
      });

      return { success: true, status: 'retry_initiated' };
    });
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

/**
 * Public-facing lead submission for Insurance enquiries.
 */
export async function submitInsuranceEnquiry(payload: {
  groupType: string;
  destination: string;
  startDate: string;
  endDate: string;
  groupSize: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  honeypot?: string;
}) {
  try {
    if (payload.honeypot && payload.honeypot.trim().length > 0) return { success: true };

    const email = String(payload.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) throw new Error('VALIDATION_ERROR: Valid business email required.');

    const name = String(payload.name || '').trim();
    if (name.length < 2) throw new Error('VALIDATION_ERROR: Contact name required.');

    const summary = [
      `Type: ${payload.groupType}`,
      `Destination: ${payload.destination}`,
      `Window: ${payload.startDate} to ${payload.endDate}`,
      `Size: ${payload.groupSize}`,
      `Message: ${payload.message || 'No additional details'}`
    ].join('\n');

    const leadId = await logLeadInternal({
      category: 'insurance',
      companyName: payload.groupType === 'corporate' ? 'Corporate Group' : 'Private Group',
      contactName: name,
      email,
      phone: payload.phone,
      description: summary,
      source: 'insurance_form'
    });

    return { success: true, leadId };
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
    if (payload.honeypot && payload.honeypot.trim().length > 0) return { success: true };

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

    // Additive Lead Model: Mirror application into the Sales Desk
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
 * Lead Management Actions
 */

export async function updateLeadDetails(sessionToken: string, leadId: string, updates: { 
  status?: string; 
  priority?: string; 
  nextFollowUp?: string | null;
  note?: string;
}) {
  try {
    const adminUid = await requireAdmin(sessionToken);
    const ref = adminDb.collection('leads').doc(leadId);
    
    const docUpdates: any = {
      updatedAt: FieldValue.serverTimestamp()
    };

    if (updates.status) docUpdates.status = updates.status;
    if (updates.priority) docUpdates.priority = updates.priority;
    if (updates.nextFollowUp !== undefined) docUpdates.nextFollowUp = updates.nextFollowUp;
    
    if (updates.note) {
      docUpdates.internalNotes = FieldValue.arrayUnion({
        note: updates.note,
        timestamp: new Date().toISOString(),
        actor: adminUid
      });
    }

    await ref.update(docUpdates);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: safeError(error) };
  }
}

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
      if (!appSnap.exists || appSnap.data()?.status !== 'qualified') throw new Error('VALIDATION_ERROR: Application must be qualified.');
      
      const agencyId = `AG_${applicationId}`;
      transaction.set(adminDb.collection('agencies').doc(agencyId), { 
        id: agencyId, 
        applicationId, 
        name: appSnap.data()!.companyName, 
        contactEmail: appSnap.data()!.businessEmail, 
        commissionRate: 0.1, 
        status: 'pending_review', 
        allowedDomains: [], 
        createdAt: FieldValue.serverTimestamp(), 
        updatedAt: FieldValue.serverTimestamp(), 
        promotedBy: adminUid 
      });
      
      transaction.update(appRef, { 
        status: 'promoted', 
        promotedAgencyId: agencyId, 
        updatedAt: FieldValue.serverTimestamp(), 
        statusHistory: FieldValue.arrayUnion({ status: 'promoted', timestamp: Timestamp.now(), actor: adminUid, reason }) 
      });
      return { success: true, agencyId };
    });
  } catch (error: any) { return { success: false, error: safeError(error) }; }
}
