import 'server-only';
import { headers } from 'next/headers';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './admin';
import { validateOrigin } from './domain';

/**
 * @fileOverview Server-side Widget Access Resolver.
 * Performs strict domain and key verification before rendering.
 */
export async function resolveWidgetAccess(publicId: string): Promise<{ ok: false } | { ok: true; brandColor: string | null }> {
  if (!/^[0-9a-f]{16}$/.test(publicId)) return { ok: false };
  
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
  
  const allowed: string[] = Array.isArray(ad.allowedDomains) ? ad.allowedDomains : [];
  const ref = (await headers()).get('referer');
  
  if (!allowed.length || !validateOrigin(ref, allowed)) { 
    console.warn('WIDGET_DENIED', publicId, ref); 
    return { ok: false }; 
  }
  
  // Track loads per month for analytics
  const month = new Date().toISOString().slice(0, 7);
  await widgetDoc.ref.set({ loads: { [month]: FieldValue.increment(1) } }, { merge: true });
  
  return { ok: true, brandColor: ad.brandColor ?? null };
}
