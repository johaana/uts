
import 'server-only';
import { adminDb } from './admin';
import { verifyWidgetSecret } from './widget-auth';
import type { Transaction, DocumentSnapshot } from 'firebase-admin/firestore';
import { isAfter } from 'date-fns';

export type ApiAuthResult = 
  | { ok: false; status: 401 | 403 | 429 | 500; error: string }
  | { 
      ok: true; 
      agencyId: string; 
      widgetId: string; 
      environment: 'sandbox' | 'production';
      credentialType: 'api' | 'widget';
      allowedJurisdictions: string[] | null;
    };

/**
 * Authenticates an API request using partner credentials.
 * Corrected for Module 2E.3: Implements isolated legacy quota mapping for production only.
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

    const isSecretValid = verifyWidgetSecret(secret, widgetData.keyHash);
    if (!isSecretValid) {
      return { ok: false, status: 401, error: 'Invalid API secret.' };
    }

    const monthKey = new Date().toISOString().slice(0, 7);
    
    return await adminDb.runTransaction(async (transaction: Transaction): Promise<ApiAuthResult> => {
      const freshDoc = (await transaction.get(widgetDoc.ref)) as DocumentSnapshot;
      const data = freshDoc.data();
      
      if (!freshDoc.exists || !data) {
        return { ok: false, status: 500, error: 'Credential record unavailable.' };
      }

      const env = data.environment || 'production';
      const type = data.credentialType || 'api'; // API keys use this path

      if (type !== 'api') {
        return { ok: false, status: 403, error: 'This credential is not authorized for API access.' };
      }

      if (env === 'production' && data.productionApproved !== true) {
        return { ok: false, status: 403, error: 'Production access has not been approved for this credential.' };
      }

      if (data.expiresAt && isAfter(new Date(), data.expiresAt.toDate())) {
        return { ok: false, status: 401, error: 'Credential has expired.' };
      }

      const agencySnap = (await transaction.get(adminDb.collection('agencies').doc(data.agencyId))) as DocumentSnapshot;
      const agencyData = agencySnap.data();

      if (!agencySnap.exists || !agencyData || agencyData.status === 'suspended') {
        return { ok: false, status: 403, error: 'Agency account is unavailable.' };
      }

      if (env === 'production' && agencyData.status !== 'active') {
        return { ok: false, status: 403, error: 'Production access requires an active agency status.' };
      }

      // --- HARDENED QUOTA ENFORCEMENT ---
      const usageKey = `${env}_${monthKey}`;
      const legacyKey = monthKey; // e.g. "2026-11"
      
      // Sum legacy usage only for production credentials to prevent burn-leak to sandbox
      const namespacedUsage = (data.loads && data.loads[usageKey]) || 0;
      const legacyUsage = (env === 'production' && data.loads && data.loads[legacyKey]) || 0;
      const totalUsed = namespacedUsage + legacyUsage;

      const quota = data.monthlyQuota || (env === 'sandbox' ? 500 : 5000);

      if (totalUsed >= quota) {
        return { ok: false, status: 429, error: 'Monthly request quota exceeded.' };
      }

      transaction.set(widgetDoc.ref, {
        loads: {
          [usageKey]: namespacedUsage + 1
        }
      }, { merge: true });

      return { 
        ok: true, 
        agencyId: data.agencyId, 
        widgetId: freshDoc.id,
        environment: env,
        credentialType: type,
        allowedJurisdictions: data.allowedJurisdictions || null
      };
    });
  } catch (error: any) {
    console.error('API_AUTH_TRANSACTION_FAILURE:', error?.message);
    return { ok: false, status: 500, error: 'Authentication service error.' };
  }
}
