import 'server-only';
import { headers, cookies } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, verifySession, getAuthoritativeUser } from './admin';
import { validateOrigin } from './domain';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Performs strict type, environment, and domain verification.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null; environment: 'sandbox' | 'production' }> {
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
  const h = await headers();
  const cookieStore = await cookies();
  const origin = h.get('origin');
  const referer = h.get('referer');
  const fetchSite = h.get('sec-fetch-site');

  // 1. Initial Lookup
  const w = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', publicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();
    
  if (w.empty) return { ok: false };
  
  const widgetDoc = w.docs[0];
  const widgetData = widgetDoc.data();
  
  // 2. Type & Environment Logic
  const type = widgetData.credentialType || 'widget';
  const env = widgetData.environment || 'production';

  // Only WIDGET types can use the loader
  if (type !== 'widget') return { ok: false };

  const a = await adminDb.collection('agencies').doc(widgetData.agencyId).get();
  const ad = a.data();
  
  if (!a.exists || !ad || ad.status === 'suspended') return { ok: false };

  // Sandbox requires at least pending_review; Production requires active
  if (env === 'production' && ad.status !== 'active') return { ok: false };
  
  // 3. Strict Origin/Session Verification
  const isInternalRequest = fetchSite === 'same-origin';
  
  if (isInternalRequest) {
    const token = (await cookieStore).get('__session')?.value || h.get('authorization')?.split('Bearer ')[1];
    if (!token) return { ok: false };

    try {
      const decoded = await verifySession(token);
      const user = await getAuthoritativeUser(decoded.uid);
      
      const isAdmin = user.role === 'admin';
      const isOwner = user.agencyId === widgetData.agencyId;
      const isActive = user.status === 'active';

      if (!isActive || (!isAdmin && !isOwner)) return { ok: false };
    } catch (e) {
      return { ok: false };
    }
  } else {
    const allowed: string[] = Array.isArray(ad.allowedDomains) ? ad.allowedDomains : [];
    const hasOriginMatch = origin && validateOrigin(origin, allowed);
    const hasRefererMatch = referer && validateOrigin(referer, allowed);

    if (!hasOriginMatch && !hasRefererMatch) {
      console.warn('WIDGET_ACCESS_DENIED: Domain not in allow-list', { publicId, origin, referer });
      return { ok: false };
    }
  }
  
  // 4. Usage Logging
  const month = new Date().toISOString().slice(0, 7);
  await widgetDoc.ref.set({ 
    loads: { [month]: FieldValue.increment(1) } 
  }, { merge: true });
  
  return { ok: true, brandColor: ad.brandColor ?? null, environment: env };
}
