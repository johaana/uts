/**
 * @fileOverview Data Visibility & Coverage Engine.
 * PURE LOGIC MODULE - Safe for client-side imports.
 * No dependencies on source.ts or firebase-admin.
 */

import { DateIntelligenceRecord, CanonicalRule } from './types';

/**
 * Technical URL validation.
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
  !!r.evidence?.source_name &&
  hasValidSourceUrl(r.evidence);

/**
 * Production Visibility Policy:
 * 1. Verified records (Sourced + High Confidence + Reviewed) are always shown.
 * 2. UNVERIFIED / PLACEHOLDERS are shown as "Awaiting Verification".
 */
export const isPubliclyVisible = (r: any) => {
  if (isVerified(r)) return true;
  // Permit unverified records if they represent an explicit "Awaiting Verification" state
  if (r.confidence === 'unverified' || r.state === 'awaiting_verification') return true;
  // If it's a known placeholder with a valid temporal definition, show it
  if (r.is_template_placeholder === true && r.rule_definition?.kind) return true;
  return false;
};

export const isServable = (r: any) => isPubliclyVisible(r);

/**
 * Pure coverage calculation based on passed rules.
 */
export function coverageFor(rules: CanonicalRule[], cc: string): 'not_yet_verified' | 'partial' | 'verified_pilot' {
  const countryRules = rules.filter(r => r.jurisdiction?.country_code === cc);
  // Tighten verification: must have at least one high-confidence verified holiday record
  const verifiedCount = countryRules.filter(r => r.source_dataset === 'HOLIDAYS' && isVerified(r)).length;
  
  if (verifiedCount === 0) return 'not_yet_verified';
  if (verifiedCount >= 5) return 'verified_pilot'; 
  return 'partial';
}

/**
 * Pure country count based on passed rules.
 */
export function verifiedCountryCount(rules: CanonicalRule[]): number {
  const codes = rules
    .filter(isVerified)
    .map(r => r.jurisdiction?.country_code);
    
  return new Set(codes).size;
}

export function dedupeByEvent<T extends { id: string; date: string; canonical_event_id?: string | null; jurisdiction: { country_code: string }; evidence?: any; confidence?: string }>(records: T[]): T[] {
  const rank: Record<string, number> = { high: 5, medium: 4, provisional: 3, reference: 2, listed: 2, unverified: 1, unsourced: 0 };
  const score = (r: T) => (rank[r.confidence || 'unsourced'] ?? 0) + (r.evidence?.source_url ? 1 : 0);
  const map = new Map<string, T>();
  
  for (const r of records) {
    if (!r.jurisdiction || !r.date) continue;
    
    const key = r.canonical_event_id 
      ? `${r.canonical_event_id}|${r.jurisdiction.country_code}|${r.date}` 
      : `${r.id}|${r.date}`;
      
    const prev = map.get(key);
    if (!prev || score(r) > score(prev)) {
      map.set(key, r);
    }
  }
  return [...map.values()];
}

export function yearCoverage(rules: CanonicalRule[], cc: string): number[] {
  const ys = new Set<number>();
  rules.filter(r => r.jurisdiction?.country_code === cc && (r.temporal_kind === 'dated' || r.rule_definition?.kind === 'dated'))
    .forEach(r => {
      const dates = r.rule_definition?.dates ?? {};
      Object.keys(dates).forEach(y => ys.add(Number(y)));
    });
  return Array.from(ys).sort((a, b) => a - b);
}
