import 'server-only';
/**
 * @fileOverview Partner Widget Authentication Engine.
 * 
 * Logic:
 * 1. Generates a Public ID (Prefix) and a high-entropy Secret.
 * 2. Returns the raw Secret for a one-time reveal to the Admin.
 * 3. Returns the Hash for persistent server-side storage.
 */

import * as crypto from 'crypto';

export type WidgetCredentialSet = {
  keyPrefix: string;
  keyHash: string;
  rawSecret: string;
};

/**
 * Generates a new widget credential set.
 * rawSecret must be displayed to the user immediately and never stored in plain text.
 */
export function generateWidgetKey(agencyId: string): WidgetCredentialSet {
  // 16 character public identifier
  const keyPrefix = crypto.randomBytes(8).toString('hex');
  
  // 32 character high-entropy secret
  const rawSecret = crypto.randomBytes(16).toString('hex');
  
  // Scrambled version for the database
  const keyHash = crypto.createHash('sha256')
    .update(rawSecret)
    .digest('hex');
  
  return {
    keyPrefix,
    keyHash,
    rawSecret
  };
}

/**
 * Constant-time comparison to prevent timing attacks.
 * Validates buffer lengths before comparison to prevent crashes.
 */
export function verifyWidgetSecret(providedSecret: string, storedHash: string): boolean {
  if (!providedSecret || !storedHash) return false;

  const providedHash = crypto.createHash('sha256')
    .update(providedSecret)
    .digest('hex');
    
  const bufA = Buffer.from(providedHash);
  const bufB = Buffer.from(storedHash);

  // crypto.timingSafeEqual throws RangeError if lengths differ.
  // We return false early; the length check itself is acceptable here as 
  // the hashes are of fixed expected length (SHA-256).
  if (bufA.length !== bufB.length) {
    return false;
  }
    
  return crypto.timingSafeEqual(bufA, bufB);
}
