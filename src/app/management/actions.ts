
'use server';

/**
 * @fileOverview Utsavs Management Server Actions
 * Hardened commercial engine (Phase C).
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
 * Additive model: creates a commerical tracking record for any intake.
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
 * Public-facing lead submission for Insurance enquiries.
 * Pure lead generation - no provider commitment.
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
