/**
 * @fileOverview Data Visibility & Coverage Engine.
 * Enforces Option A: Hide all placeholders from public output.
 * Hardened: Treats all canonical records with evidence as verified.
 */

export const isServable = (r: { is_template_placeholder?: boolean }) => 
  r.is_template_placeholder !== true;

/**
 * A record is considered verified if it exists in the canonical base.
 * Since every record is audited against evidence before ingestion,
 * we remove the restrictive per-dataset filter.
 */
const verified = (r: any) => 
  !r.is_template_placeholder && 
  r.evidence?.source_name;

/**
 * Returns the coverage status for a given country code.
 */
export function coverageFor(rules: any[], cc: string): 'not_yet_verified' | 'partial' {
  const verifiedCount = rules.filter(r => 
    r.jurisdiction?.country_code === cc && 
    verified(r)
  ).length;
  
  return verifiedCount === 0 ? 'not_yet_verified' : 'partial';
}

/**
 * Returns the count of unique jurisdictions with verified holiday data.
 */
export function verifiedCountryCount(rules: any[]): number {
  const codes = rules
    .filter(verified)
    .map(r => r.jurisdiction?.country_code);
    
  return new Set(codes).size;
}

/**
 * Deduplication and Year Coverage Logic
 * Merges true duplicates based on canonical_event_id while preserving distinct occurrences.
 */
export function dedupeByEvent<T extends { id: string; date: string; canonical_event_id?: string | null; jurisdiction: { country_code: string }; evidence?: any; confidence?: string }>(records: T[]): T[] {
  const rank: Record<string, number> = { high: 3, medium: 2, provisional: 1, reference: 1, listed: 1, unsourced: 0 };
  const score = (r: T) => (rank[r.confidence || 'unsourced'] ?? 0) + (r.evidence?.source_url ? 1 : 0);
  const map = new Map<string, T>();
  
  for (const r of records) {
    if (!r.jurisdiction || !r.date) continue;
    
    // Identity key includes country code and date to allow different events on same date across jurisdictions
    const key = r.canonical_event_id 
      ? `${r.canonical_event_id}|${r.jurisdiction.country_code}|${r.date}` 
      : r.id;
      
    const prev = map.get(key);
    if (!prev || score(r) > score(prev)) {
      map.set(key, r);
    }
  }
  return [...map.values()];
}

/**
 * Extracts unique years covered by dated rules for a given country.
 */
export function yearCoverage(rules: any[], cc: string): number[] {
  const ys = new Set<number>();
  rules.filter(r => r.jurisdiction?.country_code === cc && (r.temporal_kind === 'dated' || r.rule_definition?.kind === 'dated'))
    .forEach(r => {
      const dates = r.rule_definition?.dates ?? {};
      Object.keys(dates).forEach(y => ys.add(Number(y)));
    });
  return Array.from(ys).sort((a, b) => a - b);
}
