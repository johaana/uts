import 'server-only';
/**
 * @fileOverview Partner Widget Authentication Engine.
 * Hardened timing-safe verification and agency context resolution.
 */

import * as crypto from 'crypto';

export type TrustedAgencyContext = {
  agencyId: string;
  source: 'authenticated_session' | 'partner_widget';
  widgetId?: string;
  origin?: string;
};

/**
 * Generates a new widget credential set.
 * Returns the public ID and the hash.
 * The raw secret is generated locally for hashing and is never returned.
 */
export function generateWidgetKey(_agencyId: string) {
  const publicId = crypto.randomBytes(8).toString('hex');   // 16 hex chars — PUBLIC, used in the embed
  const secret = crypto.randomBytes(32).toString('hex');     // generated only so a hash can be stored; never shown or returned
  const keyHash = crypto.createHash('sha256').update(secret).digest('hex');
  
  return {
    keyPrefix: publicId,
    keyHash    // HASH: Safe to store in DB
  };
}

/**
 * Verifies a widget secret against its stored hash.
 * Timing-safe to prevent side-channel attacks.
 */
export function authenticateWidgetRequest(
  widgetPublicId: string,
  widgetSecret: string,
  storedHash: string
): boolean {
  if (!widgetPublicId || !widgetSecret) {
    return false;
  }

  const providedHash = crypto
    .createHash('sha256')
    .update(widgetSecret)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(providedHash),
      Buffer.from(storedHash)
    );
  } catch {
    return false;
  }
}
