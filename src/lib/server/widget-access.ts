
import 'server-only';
import { headers, cookies } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, verifySession, getAuthoritativeUser } from './admin';
import { validateOrigin } from './domain';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Refactored for Module 2E.2.1: Enforces productionApproved and namespaced quotas.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null; environment: 'sandbox' | 'production' }> {
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
  const h = await headers();
  const cookieStore = await cookies();
  const origin = h.get('origin');
  const referer = h.get('referer');
  const fetchSite = h.get('sec-fetch-site');

  const w = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', publicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();
    
  if (w.empty) return { ok: false };
  
  const widgetDoc = w.docs[0];
  const widgetData = widgetDoc.data();
  const env = widgetData.environment || 'production';
  const type = widgetData.credentialType || 'widget';

  // 1. Policy Gates
  if (type !== 'widget') return { ok: false };
  if (env === 'production' && widgetData.productionApproved !== true) return { ok: false };

  const a = await adminDb.collection('agencies').doc(widgetData.agencyId).get();
  const ad = a.data();
  
  if (!a.exists || !ad || ad.status === 'suspended') return { ok: false };
  if (env === 'production' && ad.status !== 'active') return { ok: false };
  
  // 2. Origin/Session Verification
  const isInternalRequest = fetchSite === 'same-origin';
  
  if (isInternalRequest) {
    const token = (await cookieStore).get('__session')?.value || h.get('authorization')?.split('Bearer ')[1];
    if (!token) return { ok: false };
    try {
      const decoded = await verifySession(token);
      const user = await getAuthoritativeUser(decoded.uid);
      if (user.status !== 'active' || (user.role !== 'admin' && user.agencyId !== widgetData.agencyId)) return { ok: false };
    } catch (e) {
      return { ok: false };
    }
  } else {
    const allowed: string[] = Array.isArray(ad.allowedDomains) ? ad.allowedDomains : [];
    if (!validateOrigin(origin, allowed) && !validateOrigin(referer, allowed)) return { ok: false };
  }
  
  // 3. Usage Logging (Namespaced)
  const month = new Date().toISOString().slice(0, 7);
  const usageKey = `${env}_${month}`;
  await widgetDoc.ref.set({ 
    loads: { [usageKey]: FieldValue.increment(1) } 
  }, { merge: true });
  
  return { ok: true, brandColor: ad.brandColor ?? null, environment: env };
}
