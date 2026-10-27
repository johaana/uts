import 'server-only';
import { headers, cookies } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, verifySession, getAuthoritativeUser } from './admin';
import { validateOrigin } from './domain';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Performs strict domain and status verification before rendering.
 * 
 * Logic:
 * 1. Validates the Public ID (keyPrefix).
 * 2. Checks agency status and allowed domains.
 * 3. INTERNAL PREVIEWS: Require an explicit, validated server-side session.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null }> {
  // 1. ID Format Check
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
  const h = await headers();
  const cookieStore = await cookies();
  const origin = h.get('origin');
  const referer = h.get('referer');
  const fetchSite = h.get('sec-fetch-site');

  // 2. Database Lookup (Public ID)
  const w = await adminDb.collection('agencyWidgets')
    .where('keyPrefix', '==', publicId)
    .where('status', '==', 'active')
    .limit(1)
    .get();
    
  if (w.empty) return { ok: false };
  
  const widgetDoc = w.docs[0];
  const widgetData = widgetDoc.data();
  
  const a = await adminDb.collection('agencies').doc(widgetData.agencyId).get();
  const ad = a.data();
  
  if (!a.exists || !ad || ad.status !== 'active') return { ok: false };
  
  // 3. Strict Origin/Session Verification
  const isInternalRequest = fetchSite === 'same-origin';
  
  if (isInternalRequest) {
    // INTERNAL PREVIEW: Verify real session token
    const token = cookieStore.get('__session')?.value || h.get('authorization')?.split('Bearer ')[1];
    if (!token) return { ok: false };

    try {
      const decoded = await verifySession(token);
      const user = await getAuthoritativeUser(decoded.uid);
      
      const isAdmin = user.role === 'admin';
      const isOwner = user.agencyId === widgetData.agencyId;
      const isActive = user.status === 'active';

      if (!isActive || (!isAdmin && !isOwner)) {
        console.warn('WIDGET_ACCESS_DENIED: Unauthorized internal session', { uid: decoded.uid, role: user.role });
        return { ok: false };
      }
    } catch (e) {
      return { ok: false };
    }
  } else {
    // EXTERNAL EMBED: Verify Domain Allow-list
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
  
  return { ok: true, brandColor: ad.brandColor ?? null };
}
