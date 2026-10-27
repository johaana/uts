/**
 * @fileOverview Data Visibility & Coverage Engine.
 * Enforces strict "No Source, No Fact" policy.
 */

import { DateIntelligenceRecord, CanonicalRule } from './types';

/**
 * A record is servable if it is not a placeholder.
 * Placeholders are internal templates used during research.
 */
export const isServable = (r: { is_template_placeholder?: boolean }) => 
  r.is_template_placeholder !== true;

/**
 * A record is sourced if it has a valid evidence identity and source URL.
 */
export const isSourced = (r: CanonicalRule | DateIntelligenceRecord) =>
  !!r.evidence?.source_name && !!r.evidence?.source_url;

/**
 * A record is verified if it is sourced, not a placeholder, 
 * and carries a high confidence rating based on authoritative evidence.
 */
export const isVerified = (r: CanonicalRule | DateIntelligenceRecord) => 
  !r.is_template_placeholder && isSourced(r) && r.confidence === 'high';

/**
 * Returns the coverage status for a given country code.
 */
export function coverageFor(rules: CanonicalRule[], cc: string): 'not_yet_verified' | 'partial' | 'verified_pilot' {
  const countryRules = rules.filter(r => r.jurisdiction?.country_code === cc && !r.is_template_placeholder);
  if (countryRules.length === 0) return 'not_yet_verified';
  
  const verifiedCount = countryRules.filter(isVerified).length;
  if (verifiedCount > 5) return 'verified_pilot'; // Threshold for pilot status
  return 'partial';
}

/**
 * Returns the count of unique jurisdictions with verified holiday data.
 */
export function verifiedCountryCount(rules: CanonicalRule[]): number {
  const codes = rules
    .filter(isVerified)
    .map(r => r.jurisdiction?.country_code);
    
  return new Set(codes).size;
}

/**
 * Deduplication Logic
 * Merges true duplicates while preserving distinct regional occurrences.
 */
export function dedupeByEvent<T extends { id: string; date: string; canonical_event_id?: string | null; jurisdiction: { country_code: string }; evidence?: any; confidence?: string }>(records: T[]): T[] {
  const rank: Record<string, number> = { high: 3, medium: 2, provisional: 1, reference: 1, listed: 1, unsourced: 0 };
  const score = (r: T) => (rank[r.confidence || 'unsourced'] ?? 0) + (r.evidence?.source_url ? 1 : 0);
  const map = new Map<string, T>();
  
  for (const r of records) {
    if (!r.jurisdiction || !r.date) continue;
    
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
 * Extracts years with dated entries for a given country.
 * Note: Does not imply complete annual coverage.
 */
export function yearCoverage(rules: CanonicalRule[], cc: string): number[] {
  const ys = new Set<number>();
  rules.filter(r => r.jurisdiction?.country_code === cc && (r.temporal_kind === 'dated' || r.rule_definition?.kind === 'dated'))
    .forEach(r => {
      const dates = r.rule_definition?.dates ?? {};
      Object.keys(dates).forEach(y => ys.add(Number(y)));
    });
  return Array.from(ys).sort((a, b) => a - b);
}
