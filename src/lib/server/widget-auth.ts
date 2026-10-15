import 'server-only';
/**
 * @fileOverview Partner Widget Authentication Engine.
 * Hardened timing-safe verification and agency context resolution.
 */

import { adminDb } from './admin';
import * as crypto from 'crypto';

export type TrustedAgencyContext = {
  agencyId: string;
  source: 'authenticated_session' | 'partner_widget';
  widgetId?: string;
  origin?: string;
};

/**
 * Generates a new widget credential set.
 * Returns the public ID, the raw secret (for one-time delivery), and the hash.
 */
export function generateWidgetKey(agencyId: string) {
  const publicId = crypto.randomBytes(8).toString('hex');
  const secret = `uwk_${crypto.randomBytes(24).toString('hex')}`;
  const keyHash = crypto.createHash('sha256').update(secret).digest('hex');
  
  return {
    keyPrefix: publicId,
    secret,    // RAW SECRET: Must be delivered once then discarded
    keyHash    // HASH: Safe to store in DB
  };
}

/**
 * Authenticates a request using a public ID and raw secret.
 */
export async function authenticateWidgetRequest(
  origin: string | null,
  widgetPublicId: string,
  widgetSecret: string
): Promise<TrustedAgencyContext> {
  if (!widgetPublicId || !widgetSecret) {
    throw new Error("UNAUTHORIZED: Incomplete credentials.");
  }

  const widgetSnap = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', widgetPublicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();

  if (widgetSnap.empty) {
    throw new Error("UNAUTHORIZED: Invalid or inactive widget ID.");
  }

  const widgetDoc = widgetSnap.docs[0];
  const widgetData = widgetDoc.data();

  // Timing-safe comparison of the provided secret's hash vs stored hash
  const hashedSecret = crypto.createHash('sha256').update(widgetSecret).digest('hex');
  const given = Buffer.from(hashedSecret, 'hex');
  const stored = Buffer.from(String(widgetData.keyHash ?? ''), 'hex');
  
  if (given.length !== stored.length || !crypto.timingSafeEqual(given, stored)) {
    throw new Error('UNAUTHORIZED: Credential verification failed.');
  }

  const agencyId = widgetData.agencyId;
  const agencySnap = await adminDb.collection('agencies').doc(agencyId).get();
  const agencyData = agencySnap.data();
  
  if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
    throw new Error("UNAUTHORIZED: Agency is suspended or not found.");
  }

  return {
    agencyId,
    widgetId: widgetDoc.id,
    origin: origin || 'unknown',
    source: 'partner_widget'
  };
}
