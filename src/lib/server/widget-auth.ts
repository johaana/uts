import 'server-only';
/**
 * @fileOverview Partner Widget Authentication Engine.
 * Handles credential verification, agency resolution, and request attribution.
 */

import { adminDb } from './admin';
import { validateOrigin } from './domain';
import * as crypto from 'crypto';

export type TrustedAgencyContext = {
  agencyId: string;
  source: 'authenticated_session' | 'partner_widget';
  widgetId?: string;
  origin?: string;
};

/**
 * Generates a new secure widget credential.
 * Returns the raw key (for one-time display) and the hash for storage.
 */
export function generateWidgetKey(_agencyId: string) {
  const publicId = crypto.randomBytes(8).toString('hex');       // 16 hex chars — PUBLIC
  const secret = crypto.randomBytes(32).toString('hex');         // never shown or stored in clear
  const keyHash = crypto.createHash('sha256').update(secret).digest('hex');
  
  return {
    keyPrefix: publicId,
    keyHash
  };
}

/**
 * Authenticates a widget request using its key and origin.
 * Resolves the authoritative agencyId.
 */
export async function authenticateWidgetRequest(
  origin: string | null,
  widgetKey: string
): Promise<TrustedAgencyContext> {
  if (!widgetKey) {
    throw new Error("UNAUTHORIZED: Widget key is required.");
  }

  // 1. Parse Key (uts_widget_<publicId>_<secret>)
  const parts = widgetKey.split('_');
  if (parts.length !== 4 || parts[0] !== 'uts' || parts[1] !== 'widget') {
    throw new Error("UNAUTHORIZED: Invalid widget key format.");
  }

  const publicId = parts[2];
  const secret = parts[3];

  // 2. Load Widget Record
  const widgetSnap = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', publicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();

  if (widgetSnap.empty) {
    throw new Error("UNAUTHORIZED: Widget credential not found or revoked.");
  }

  const widgetDoc = widgetSnap.docs[0];
  const widgetData = widgetDoc.data();

  // 3. Verify Secret Hash
  const hashedSecret = crypto.createHash('sha256').update(secret).digest('hex');
  const given = Buffer.from(hashedSecret, 'hex');
  const stored = Buffer.from(String(widgetData.keyHash ?? ''), 'hex');
  if (given.length !== stored.length || !crypto.timingSafeEqual(given, stored)) {
    throw new Error('UNAUTHORIZED: Widget authentication failed.');
  }

  // 4. Resolve and Verify Agency
  const agencyId = widgetData.agencyId;
  const agencySnap = await adminDb.collection('agencies').doc(agencyId).get();
  const agencyData = agencySnap.data();
  
  if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
    throw new Error("UNAUTHORIZED: Agency is not active.");
  }

  // 5. Enforce Domain Security
  const allowedDomains = agencyData.allowedDomains || [];
  if (!validateOrigin(origin, allowedDomains)) {
    console.error(`ORIGIN_REJECTED: agency=${agencyId} origin=${origin}`);
    throw new Error("UNAUTHORIZED: This domain is not authorized to use this widget.");
  }

  return {
    agencyId,
    widgetId: widgetDoc.id,
    origin: origin || 'unknown',
    source: 'partner_widget'
  };
}
