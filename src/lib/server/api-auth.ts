import 'server-only';
import { adminDb } from './admin';
import { verifyWidgetSecret } from './widget-auth';
import { FieldValue } from 'firebase-admin/firestore';

export type ApiAuthResult = 
  | { ok: false; status: 401 | 403 | 429; error: string }
  | { ok: true; agencyId: string; widgetId: string };

/**
 * Authenticates an API request using partner credentials.
 * Enforces per-partner monthly quotas and usage accounting.
 */
export async function authenticatePartnerRequest(
  publicId: string | null,
  secret: string | null
): Promise<ApiAuthResult> {
  // 1. Presence Check
  if (!publicId || !secret) {
    return { ok: false, status: 401, error: 'Missing X-API-KEY or X-API-SECRET headers.' };
  }

  // 2. Database Lookup
  const widgetSnap = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', publicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();

  if (widgetSnap.empty) {
    return { ok: false, status: 401, error: 'Invalid or revoked API key.' };
  }

  const widgetDoc = widgetSnap.docs[0];
  const widgetData = widgetDoc.data();

  // 3. Secret Verification (Constant-time)
  const isSecretValid = verifyWidgetSecret(secret, widgetData.keyHash);
  if (!isSecretValid) {
    return { ok: false, status: 401, error: 'Invalid API secret.' };
  }

  // 4. Agency Status Check
  const agencySnap = await adminDb.collection('agencies').doc(widgetData.agencyId).get();
  const agencyData = agencySnap.data();

  if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
    return { ok: false, status: 403, error: 'Agency account is suspended or inactive.' };
  }

  // 5. Quota Enforcement (Monthly Window)
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyUsage = (widgetData.loads && widgetData.loads[currentMonth]) || 0;
  const quota = widgetData.monthlyQuota || 5000; // Default tier

  if (monthlyUsage >= quota) {
    return { ok: false, status: 429, error: 'Monthly request quota exceeded.' };
  }

  // 6. Usage Accounting (Atomic Increment)
  await widgetDoc.ref.set({
    loads: {
      [currentMonth]: FieldValue.increment(1)
    }
  }, { merge: true });

  return { 
    ok: true, 
    agencyId: widgetData.agencyId, 
    widgetId: widgetDoc.id 
  };
}
