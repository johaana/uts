/**
 * @fileOverview Normalization Layer.
 * Hardened deterministic identity and non-mutating transformations.
 */

import { CanonicalRule, HolidayRule, TemporalKind, SourceEvidence, ConfidenceTier, EditorialContent } from './types';
import { DATA_REGISTRY } from './data/registry';
import { COUNTRY_LABELS } from '../calendar-intelligence';
import { EDITORIAL_REGISTRY } from '../festival-data';

/**
 * Normalizes a string for comparison by removing common suffixes, 
 * punctuation and forcing lowercase.
 */
function simplifyName(name: string): string {
  return name.toLowerCase()
    .replace(/( day| festival|'s| pujan| puja)/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

/**
 * Deterministic 4-tier metadata resolver for cultural narratives.
 * Implements strict Jurisdiction Guard.
 */
export function resolveMetadata(ruleName: string, countryCode: string, eventId: string | null): EditorialContent | null {
  const normalizedRule = simplifyName(ruleName);
  
  // Tier 1: Exact Stable ID Match
  if (eventId) {
    const byId = EDITORIAL_REGISTRY.find(e => 
      e.canonical_event_id === eventId && 
      (e.country_code === null || e.country_code === countryCode)
    );
    if (byId) return byId;
  }

  // Tier 2: Explicit Alias Match with Jurisdiction Guard
  const byAlias = EDITORIAL_REGISTRY.find(e => 
    e.aliases.includes(ruleName) && 
    (e.country_code === null || e.country_code === countryCode)
  );
  if (byAlias) return byAlias;

  // Tier 3: Normalized Name Match with Jurisdiction Guard
  const candidates = EDITORIAL_REGISTRY.filter(e => {
    const nameMatch = simplifyName(e.title) === normalizedRule;
    const geoMatch = e.country_code === null || e.country_code === countryCode;
    return nameMatch && geoMatch;
  });

  // Tier 4: Fail Safe - Only return if unambiguous
  if (candidates.length === 1) return candidates[0];

  return null;
}

/**
 * Maps the internal rule kind to the public TemporalKind.
 */
export function mapTemporalKind(rule: HolidayRule): TemporalKind {
  switch (rule.kind) {
    case "fixed":
    case "nth":
    case "easter":
      return "recurring";
    case "dated":
      return "dated";
    default:
      return "event";
  }
}

/**
 * Generates a stable, reproducible ID based on record properties.
 */
function generateRuleId(cc: string, rule: any, datasetName: string): string {
  const name = rule.name || rule.topic || "UNNAMED";
  const cleanName = name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
  const regionPart = rule.region ? `_${rule.region.replace(/\s+/g, '_')}` : '';
  
  let fingerprint = rule.kind || rule.temporal_kind || "policy";
  if (rule.kind === 'fixed') fingerprint += `_${rule.month}_${rule.day}`;
  else if (rule.kind === 'nth') fingerprint += `_${rule.month}_${rule.dow}_${rule.n}`;
  else if (rule.kind === 'dated' && rule.dates) fingerprint += `_${Object.keys(rule.dates).sort()[0]}`;
  
  return `RULE_${cc}${regionPart}_${datasetName}_${cleanName}_${fingerprint}`.toUpperCase();
}

export function getCanonicalRules(): CanonicalRule[] {
  const rules: CanonicalRule[] = [];

  Object.entries(DATA_REGISTRY.HOLIDAYS).forEach(([cc, holidayRules]) => {
    holidayRules.forEach((rule) => {
      if (!rule || !rule.name) return;
      const rule_id = generateRuleId(cc, rule, 'HOLIDAYS');
      const canonical_event_id = (rule as any).canonical_event_id ?? null;
      
      const evidence: SourceEvidence = rule.evidence ?? { source_name: null, source_url: "" };
      const confidence: ConfidenceTier = (evidence.source_url) ? (rule.confidence || 'medium') : 'unsourced';
      const hStatus = rule.holiday_status || 'observance';
      
      const meta = resolveMetadata(rule.name, cc, canonical_event_id);
      
      // Default advice serves as the "Operational Fact" layer baseline
      let defaultAdvice = "Refer to official local guidance for closure status.";
      if (hStatus === 'compulsory') defaultAdvice = "Statutory public holiday; check official institution calendars for confirmed closures.";
      if (hStatus === 'restricted') defaultAdvice = "Optional/restricted holiday; private sector and market operations typically continue.";

      rules.push({
        id: `${rule_id}__CANONICAL`, 
        rule_id,
        source_dataset: 'HOLIDAYS',
        name: rule.name,
        aliases: rule.aliases || [],
        canonical_event_id,
        category: rule.type || 'holiday',
        holiday_status: hStatus,
        link: meta?.slug ? `/festivals/${meta.slug}` : null,
        description: meta?.cultural_story || undefined, // Layer A: Cultural Story
        jurisdiction: { 
          country_code: cc, 
          country_name: COUNTRY_LABELS[cc] || cc, 
          region: rule.region,
          scope: rule.region ? 'regional' : 'national'
        },
        purpose_relevance: rule.purpose_relevance || ["travel", "business", "study", "workforce", "logistics"],
        temporal_kind: mapTemporalKind(rule),
        state: rule.status || 'confirmed',
        confidence,
        evidence,
        rule_definition: rule,
        is_template_placeholder: (rule as any).is_template_placeholder === true,
        provenance: rule.version_info || { version: "v4.2.8", verified_at: "2026-10-28" },
        consequences: { 
          implication: defaultAdvice, // Layer C: Operational Fact
          advice: {
            traveler: meta?.practical_tips || rule.advice?.traveler || defaultAdvice, // Layer B: Practical Tip
            study: rule.advice?.study || defaultAdvice,
            corporate: rule.advice?.corporate || defaultAdvice
          },
          affected_operations: ['government', 'banking'], 
          severity: hStatus === 'compulsory' ? 'high' : 'low' 
        }
      });
    });
  });

  const datasets = [
    { name: 'REGIONAL', data: DATA_REGISTRY.REGIONAL_INTELLIGENCE },
    { name: 'STUDENT_EXTRA', data: DATA_REGISTRY.STUDENT_INTEL_EXTRA },
    { name: 'STUDY_TIMING', data: DATA_REGISTRY.STUDY_INSTITUTIONAL_TIMING },
    { name: 'CORPORATE_INTEL', data: DATA_REGISTRY.CORPORATE_INTELLIGENCE },
    { name: 'CORPORATE_TRAVEL', data: DATA_REGISTRY.CORPORATE_TRAVEL_INTELLIGENCE_DATA },
    { name: 'BANKING', data: DATA_REGISTRY.BANKING_INTELLIGENCE_DATA },
    { name: 'MARKETS', data: DATA_REGISTRY.CORPORATE_MARKET_DEPTH_ADDITIONS },
    { name: 'CUSTOMS', data: DATA_REGISTRY.CUSTOMS_INTELLIGENCE_DATA },
    { name: 'STUDENT_RISK', data: DATA_REGISTRY.STUDENT_RISK_DATA },
    { name: 'GLOBAL_EXPANSION', data: DATA_REGISTRY.OPERATIONAL_GLOBAL_EXPANSION }
  ];

  datasets.forEach(set => {
    if (!set.data) return;
    set.data.forEach((obj: any) => {
      const normalizedJurisdiction = obj.jurisdiction 
        ? { ...obj.jurisdiction } 
        : { country_code: obj.country, country_name: COUNTRY_LABELS[obj.country] || obj.country, scope: 'national' };
      
      if (!normalizedJurisdiction.country_code) return;

      const rule_id = generateRuleId(normalizedJurisdiction.country_code, obj, set.name);
      const baseText = obj.summary || obj.consequences?.implication || "Verified policy information; refer to source for detailed compliance rules.";
      const evidence: SourceEvidence = obj.evidence ?? { source_name: null, source_url: "" };
      const confidence: ConfidenceTier = (evidence.source_url) ? (obj.confidence || 'medium') : 'unsourced';

      const meta = resolveMetadata(obj.name || obj.topic, normalizedJurisdiction.country_code, obj.canonical_event_id || null);

      rules.push({
        ...obj,
        rule_id,
        id: `${rule_id}__CANONICAL`,
        source_dataset: set.name,
        description: obj.description || meta?.cultural_story || undefined,
        jurisdiction: normalizedJurisdiction,
        temporal_kind: obj.temporal_kind || 'standing',
        state: obj.state || 'confirmed',
        confidence,
        evidence,
        holiday_status: obj.holiday_status || 'observance',
        provenance: obj.version_info || { version: "v4.2.8", verified_at: "2026-10-28" },
        consequences: {
          implication: baseText,
          advice: obj.consequences?.advice || { traveler: baseText, study: baseText, corporate: baseText },
          affected_operations: obj.consequences?.affected_operations || ['admin'],
          severity: obj.consequences?.severity || 'low'
        }
      });
    });
  });

  return rules;
}
