import 'server-only';
import { adminDb } from './admin';
import { verifyWidgetSecret } from './widget-auth';
import type { Transaction, DocumentSnapshot } from 'firebase-admin/firestore';

export type ApiAuthResult = 
  | { ok: false; status: 401 | 403 | 429 | 500; error: string }
  | { ok: true; agencyId: string; widgetId: string };

/**
 * Authenticates an API request using partner credentials.
 * USES A TRANSACTION to ensure quota enforcement under concurrency.
 */
export async function authenticatePartnerRequest(
  publicId: string | null,
  secret: string | null
): Promise<ApiAuthResult> {
  if (!adminDb) {
    return { ok: false, status: 500, error: 'Database service unavailable.' };
  }

  if (!publicId || !secret) {
    return { ok: false, status: 401, error: 'Missing X-API-KEY or X-API-SECRET headers.' };
  }

  try {
    // 1. Initial lookup to find the document reference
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

    // 2. Secret Verification (Constant-time)
    const isSecretValid = verifyWidgetSecret(secret, widgetData.keyHash);
    if (!isSecretValid) {
      return { ok: false, status: 401, error: 'Invalid API secret.' };
    }

    // 3. Transactional Quota Check and Increment
    const currentMonth = new Date().toISOString().slice(0, 7);
    
    const result: ApiAuthResult = await adminDb.runTransaction(async (transaction: Transaction): Promise<ApiAuthResult> => {
      const freshDoc = (await transaction.get(widgetDoc.ref)) as DocumentSnapshot;
      const data = freshDoc.data();
      
      if (!freshDoc.exists || !data) {
        return { ok: false, status: 500, error: 'Widget record unavailable.' };
      }

      const monthlyUsage = (data.loads && data.loads[currentMonth]) || 0;
      const quota = data.monthlyQuota || 5000;

      if (monthlyUsage >= quota) {
        return { ok: false, status: 429, error: 'Monthly request quota exceeded.' };
      }

      // Check agency status within transaction for absolute consistency
      const agencySnap = (await transaction.get(adminDb.collection('agencies').doc(data.agencyId))) as DocumentSnapshot;
      const agencyData = agencySnap.data();

      if (!agencySnap.exists || !agencyData || agencyData.status !== 'active') {
        return { ok: false, status: 403, error: 'Agency account is suspended or inactive.' };
      }

      // Commit usage
      transaction.set(widgetDoc.ref, {
        loads: {
          [currentMonth]: monthlyUsage + 1
        }
      }, { merge: true });

      return { ok: true, agencyId: data.agencyId, widgetId: freshDoc.id };
    });

    return result;
  } catch (error: any) {
    console.error('API_AUTH_TRANSACTION_FAILURE:', error?.message);
    return { ok: false, status: 500, error: 'Authentication service error.' };
  }
}
