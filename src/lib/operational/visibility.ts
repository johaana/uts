/**
 * @fileOverview Data Visibility & Coverage Engine.
 * Enforces strict "No Source, No Fact" policy.
 */

import { DateIntelligenceRecord, CanonicalRule } from './types';

/**
 * Technical URL validation.
 * Non-empty source name and syntactically correct HTTP(S) URL required.
 */
export function hasValidSourceUrl(
  evidence?: { source_name?: string | null; source_url?: string | null } | null
): boolean {
  if (!evidence?.source_name?.trim() || !evidence.source_url?.trim()) {
    return false;
  }

  try {
    const url = new URL(evidence.source_url);
    return (
      (url.protocol === 'https:' || url.protocol === 'http:') &&
      !!url.hostname &&
      !/\s/.test(evidence.source_url)
    );
  } catch {
    return false;
  }
}

/**
 * A record is sourced if it has a technically valid evidence identity and source URL.
 */
export const isSourced = (r: { evidence?: { source_name?: string | null; source_url?: string | null } | null }) =>
  hasValidSourceUrl(r.evidence);

/**
 * A record is verified if it is sourced, not a placeholder, 
 * has passed manual review (High Confidence) AND evidence_reviewed is true.
 */
export const isVerified = (r: { 
  is_template_placeholder?: boolean; 
  confidence?: string; 
  evidence?: { source_name?: string | null; source_url?: string | null; evidence_reviewed?: boolean } | null 
}) => 
  r.is_template_placeholder !== true && 
  r.confidence === 'high' && 
  r.evidence?.evidence_reviewed === true &&
  isSourced(r);

/**
 * Production Visibility Policy:
 * Only verified records (Sourced + High Confidence + Reviewed) appear on public outputs.
 */
export const isPubliclyVisible = (r: any) => isVerified(r);

/**
 * Internal helper for servable check (legacy compatibility).
 */
export const isServable = (r: { is_template_placeholder?: boolean }) => 
  r.is_template_placeholder !== true;

/**
 * Returns the coverage status for a given country code.
 */
export function coverageFor(rules: CanonicalRule[], cc: string): 'not_yet_verified' | 'partial' | 'verified_pilot' {
  const countryRules = rules.filter(r => r.jurisdiction?.country_code === cc && !r.is_template_placeholder);
  if (countryRules.length === 0) return 'not_yet_verified';
  
  const verifiedCount = countryRules.filter(isVerified).length;
  if (verifiedCount >= 5) return 'verified_pilot'; 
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
