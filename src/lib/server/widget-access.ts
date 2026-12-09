
import 'server-only';
import { headers, cookies } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, verifySession, getAuthoritativeUser } from './admin';
import { validateOrigin } from './domain';
import { isAfter } from 'date-fns';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Hardened for Module 2E.3: Transactional quota enforcement and legacy mapping.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null; environment: 'sandbox' | 'production' }> {
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
  const h = await headers();
  const cookieStore = await cookies();
  const origin = h.get('origin');
  const referer = h.get('referer');
  const fetchSite = h.get('sec-fetch-site');

  try {
    const w = await adminDb.collection('agencyWidgets')
      .where('keyPrefix', '==', publicId)
      .where('status', '==', 'active')
      .limit(1)
      .get();
      
    if (w.empty) return { ok: false };
    
    const widgetDoc = w.docs[0];
    const widgetData = widgetDoc.data();

    return await adminDb.runTransaction(async (transaction) => {
      const freshDoc = await transaction.get(widgetDoc.ref);
      const data = freshDoc.data();
      if (!data) return { ok: false };

      const env = data.environment || 'production';
      const type = data.credentialType || 'widget';

      if (type !== 'widget') return { ok: false };
      if (env === 'production' && data.productionApproved !== true) return { ok: false };
      if (data.expiresAt && isAfter(new Date(), data.expiresAt.toDate())) return { ok: false };

      const a = await transaction.get(adminDb.collection('agencies').doc(data.agencyId));
      const ad = a.data();
      
      if (!a.exists || !ad || ad.status === 'suspended') return { ok: false };
      if (env === 'production' && ad.status !== 'active') return { ok: false };
      
      // 1. Origin/Session Verification
      const isInternalRequest = (await fetchSite) === 'same-origin';
      
      if (isInternalRequest) {
        const token = (await cookieStore).get('__session')?.value || h.get('authorization')?.split('Bearer ')[1];
        if (!token) return { ok: false };
        try {
          const decoded = await verifySession(token);
          const user = await getAuthoritativeUser(decoded.uid);
          if (user.status !== 'active' || (user.role !== 'admin' && user.agencyId !== data.agencyId)) return { ok: false };
        } catch {
          return { ok: false };
        }
      } else {
        const allowed: string[] = Array.isArray(ad.allowedDomains) ? ad.allowedDomains : [];
        if (!validateOrigin(origin, allowed) && !validateOrigin(referer, allowed)) return { ok: false };
      }
      
      // 2. Quota Enforcement
      const monthKey = new Date().toISOString().slice(0, 7);
      const usageKey = `${env}_${monthKey}`;
      const legacyKey = monthKey;
      
      const namespacedUsage = (data.loads && data.loads[usageKey]) || 0;
      const legacyUsage = (env === 'production' && data.loads && data.loads[legacyKey]) || 0;
      const totalUsed = namespacedUsage + legacyUsage;

      const quota = data.monthlyQuota || (env === 'sandbox' ? 500 : 5000);
      if (totalUsed >= quota) return { ok: false };

      transaction.set(widgetDoc.ref, { 
        loads: { [usageKey]: namespacedUsage + 1 } 
      }, { merge: true });
      
      return { ok: true, brandColor: ad.brandColor ?? null, environment: env };
    });
  } catch (err) {
    console.error('WIDGET_ACCESS_FAILURE:', err);
    return { ok: false };
  }
}
