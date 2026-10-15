import 'server-only';
import { headers } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './admin';
import { validateOrigin } from './domain';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Performs strict domain and credential verification before rendering.
 * 
 * Logic:
 * 1. Validates the public ID format.
 * 2. Checks Sec-Fetch-Site: 'same-origin' is permitted (internal previews).
 * 3. Validates 'Origin' and 'Referer' against the agency allowlist for all others.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null }> {
  // 1. Format Validation
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
  const h = await headers();
  const origin = h.get('origin');
  const referer = h.get('referer');
  const fetchSite = h.get('sec-fetch-site');

  // 2. Database Lookup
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
  
  // 3. Multi-Signal Origin Verification
  const allowed: string[] = Array.isArray(ad.allowedDomains) ? ad.allowedDomains : [];
  
  // Allow if it's our own domain (for internal management portal previews)
  if (fetchSite === 'same-origin') {
    // Trusted internal context
  } else {
    // Cross-site or non-standard browser request
    const hasOriginMatch = origin && validateOrigin(origin, allowed);
    const hasRefererMatch = referer && validateOrigin(referer, allowed);

    if (!hasOriginMatch && !hasRefererMatch) {
      console.warn('WIDGET_ACCESS_DENIED', { 
        publicId, 
        origin, 
        referer, 
        fetchSite, 
        agencyId: widgetData.agencyId 
      });
      return { ok: false };
    }
  }
  
  // 4. Usage Analytics
  const month = new Date().toISOString().slice(0, 7);
  await widgetDoc.ref.set({ 
    loads: { [month]: FieldValue.increment(1) } 
  }, { merge: true });
  
  return { ok: true, brandColor: ad.brandColor ?? null };
}
