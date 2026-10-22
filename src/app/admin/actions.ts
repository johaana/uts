'use server';
/**
 * @fileOverview Administrative Server Actions for Date Intelligence
 * Implements strict claim verification and Admin SDK writes.
 * Added Source Monitor Phase 1: Reachability Checker with SSRF protection.
 * Hardened Redirect Logic: Manual hop validation to prevent late-stage SSRF.
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { getCanonicalRules } from '@/lib/operational/normalize';
import { isServable } from '@/lib/operational/visibility';

async function requireAdmin(token: string) {
  const d = await verifySession(token);
  if (d.role !== 'admin') throw new Error('UNAUTHORIZED');
  const u = await getAuthoritativeUser(d.uid);
  if (u.role !== 'admin' || u.status !== 'active') throw new Error('UNAUTHORIZED');
  return d.uid;
}

const clean = (o: any): any => {
  if (o === undefined) return null;
  if (o === null || typeof o !== 'object') return o;
  if (Array.isArray(o)) return o.map(clean);
  return Object.fromEntries(
    Object.entries(o)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => [k, clean(v)])
  );
};

export async function listDrafts(token: string) {
  await requireAdmin(token);
  const snap = await adminDb.collection('intelligence_records')
    .where('status', '==', 'draft')
    .get();
  
  return JSON.parse(JSON.stringify(
    snap.docs.map((d: any) => ({ firestoreId: d.id, ...d.data() }))
  ));
}

export async function publishRecord(token: string, firestoreId: string) {
  const uid = await requireAdmin(token);
  const ref = adminDb.collection('intelligence_records').doc(firestoreId);
  const snap = await ref.get();
  
  if (!snap.exists || snap.data()?.status !== 'draft') {
    throw new Error('VALIDATION_ERROR: Record not found or not in draft status.');
  }

  await ref.update({
    status: 'published',
    publishedBy: uid,
    updatedAt: FieldValue.serverTimestamp(),
  });
  return { success: true };
}

export async function syncCanonical(token: string) {
  await requireAdmin(token);
  const rules = getCanonicalRules();
  
  // Data Honesty: Filter out placeholders for publication
  const publishable = rules.filter(isServable);
  
  // Batch processing for large datasets
  for (let i = 0; i < publishable.length; i += 400) {
    const batch = adminDb.batch();
    publishable.slice(i, i + 400).forEach((r: any) => {
      const docRef = adminDb.collection('intelligence_records').doc(r.rule_id);
      // Logic: high confidence goes to published, medium/others stay as draft for review
      const targetStatus = r.confidence === 'high' ? 'published' : 'draft';
      batch.set(docRef, clean({ ...r, status: targetStatus }), { merge: true });
    });
    await batch.commit();
  }
  
  return { success: true, count: publishable.length };
}

/**
 * Source Monitor Phase 1: Reachability Checker
 * Performs an in-memory health check of authoritative URLs with SSRF protection.
 * Manual Redirect Logic: Validates every Location header before following.
 */
export async function checkSourceHealth(token: string) {
  await requireAdmin(token);
  const rules = getCanonicalRules();
  
  const sourceMap = new Map<string, string>();
  rules.forEach(r => {
    if (!r.is_template_placeholder && r.evidence.source_name && r.evidence.source_url) {
      sourceMap.set(r.evidence.source_url, r.evidence.source_name);
    }
  });

  const urls = Array.from(sourceMap.keys()).slice(0, 30);

  const isUrlSafe = (urlString: string) => {
    try {
      const url = new URL(urlString);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
      const hostname = url.hostname.toLowerCase();
      if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname === '0.0.0.0') return false;
      if (hostname.startsWith('10.') || hostname.startsWith('192.168.') || hostname.startsWith('172.16.') || 
          hostname.startsWith('172.17.') || hostname.startsWith('172.18.') || hostname.startsWith('172.19.') ||
          hostname.startsWith('172.20.') || hostname.startsWith('172.21.') || hostname.startsWith('172.22.') ||
          hostname.startsWith('172.23.') || hostname.startsWith('172.24.') || hostname.startsWith('172.25.') ||
          hostname.startsWith('172.26.') || hostname.startsWith('172.27.') || hostname.startsWith('172.28.') ||
          hostname.startsWith('172.29.') || hostname.startsWith('172.30.') || hostname.startsWith('172.31.')) return false;
      if (hostname === '169.254.169.254' || hostname === 'metadata.google.internal' || hostname === 'instance-data') return false;
      return true;
    } catch {
      return false;
    }
  };

  const results = await Promise.all(urls.map(async (initialUrl) => {
    const name = sourceMap.get(initialUrl)!;
    let currentUrl = initialUrl;
    let hopCount = 0;
    const maxHops = 3;

    while (hopCount < maxHops) {
      if (!isUrlSafe(currentUrl)) {
        return { 
          url: initialUrl, name, status: 0, ok: false, 
          error: hopCount === 0 ? 'FORBIDDEN_DESTINATION' : 'FORBIDDEN_REDIRECT', 
          timestamp: new Date().toISOString() 
        };
      }

      try {
        const start = Date.now();
        const res = await fetch(currentUrl, { 
          method: 'HEAD', 
          headers: { 'User-Agent': 'UtsavsMonitor/1.1 (+https://www.utsavs.com)' },
          redirect: 'manual', // Manual handling for SSRF safety
          signal: AbortSignal.timeout(5000) 
        });
        const end = Date.now();

        if (res.status >= 300 && res.status < 400) {
          const next = res.headers.get('location');
          if (!next) return { url: initialUrl, name, status: res.status, ok: false, error: 'BAD_REDIRECT', timestamp: new Date().toISOString() };
          currentUrl = new URL(next, currentUrl).toString();
          hopCount++;
          continue;
        }

        return { 
          url: initialUrl, 
          name,
          status: res.status, 
          ok: res.ok, 
          latency: end - start,
          timestamp: new Date().toISOString()
        };
      } catch (e: any) {
        return { 
          url: initialUrl, 
          name,
          status: 0, 
          ok: false, 
          error: e.name === 'TimeoutError' ? 'TIMEOUT' : 'FAILED',
          timestamp: new Date().toISOString()
        };
      }
    }

    return { url: initialUrl, name, status: 0, ok: false, error: 'TOO_MANY_HOPS', timestamp: new Date().toISOString() };
  }));

  return results;
}
