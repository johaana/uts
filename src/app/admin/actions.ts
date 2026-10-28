'use server';
/**
 * @fileOverview Administrative Server Actions for Date Intelligence
 * Hardened Source Health Monitoring (Phase 6).
 */

import { adminDb, verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { getCanonicalRules } from '@/lib/operational/normalize';
import { isServable, verifiedCountryCount } from '@/lib/operational/visibility';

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

/**
 * Fetches high-level data stats for the admin dashboard.
 * Preserves server-only boundary for getCanonicalRules.
 */
export async function getAdminStats(token: string) {
  await requireAdmin(token);
  const rules = getCanonicalRules();
  return {
    vCount: verifiedCountryCount(rules),
    pCount: rules.filter(r => !isServable(r)).length,
    totalRules: rules.length
  };
}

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
  const publishable = rules.filter(isServable);
  
  for (let i = 0; i < publishable.length; i += 400) {
    const batch = adminDb.batch();
    publishable.slice(i, i + 400).forEach((r: any) => {
      const docRef = adminDb.collection('intelligence_records').doc(r.rule_id);
      // Logic: Only publish high-confidence records by default; others stay as draft
      const targetStatus = r.confidence === 'high' && r.evidence?.evidence_reviewed === true ? 'published' : 'draft';
      batch.set(docRef, clean({ ...r, status: targetStatus }), { merge: true });
    });
    await batch.commit();
  }
  
  return { success: true, count: publishable.length };
}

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
      if (hostname.startsWith('10.') || hostname.startsWith('192.168.') || hostname.startsWith('172.16.')) return false;
      return true;
    } catch { return false; }
  };

  const results = await Promise.all(urls.map(async (initialUrl) => {
    const name = sourceMap.get(initialUrl)!;
    if (!isUrlSafe(initialUrl)) return { url: initialUrl, name, ok: false, error: 'FORBIDDEN' };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const start = Date.now();
      // Layer 1: HEAD
      let res = await fetch(initialUrl, { 
        method: 'HEAD', 
        headers: { 'User-Agent': 'UtsavsMonitor/1.2' },
        signal: controller.signal
      });

      // Layer 2: Bounded GET Fallback (for servers that block HEAD)
      if (!res.ok || res.status === 405) {
        res = await fetch(initialUrl, { 
          method: 'GET', 
          headers: { 'User-Agent': 'UtsavsMonitor/1.2', 'Range': 'bytes=0-1024' },
          signal: controller.signal
        });
      }

      clearTimeout(timeoutId);
      const end = Date.now();

      return { 
        url: initialUrl, name, status: res.status, ok: res.ok, 
        latency: end - start, timestamp: new Date().toISOString()
      };
    } catch (e: any) {
      clearTimeout(timeoutId);
      return { 
        url: initialUrl, name, status: 0, ok: false, 
        error: e.name === 'AbortError' ? 'TIMEOUT' : 'FAILED', 
        timestamp: new Date().toISOString() 
      };
    }
  }));

  return results;
}
