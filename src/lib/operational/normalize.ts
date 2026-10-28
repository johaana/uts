/**
 * @fileOverview Normalization Layer.
 * Hardened deterministic identity and non-mutating transformations.
 */

import { CanonicalRule, HolidayRule, TemporalKind, SourceEvidence, ConfidenceTier, HolidayStatus } from './types';
import { DATA_REGISTRY } from './data/registry';
import { COUNTRY_LABELS } from '../calendar-intelligence';
import { allEvents as libraryMetadata } from '../festival-data';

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
 * Deterministic metadata resolver for cultural narratives.
 */
export function resolveMetadata(ruleName: string, countryCode: string, eventId: string | null) {
  // 1. Priority: Match by stable canonical ID
  if (eventId) {
    const byId = libraryMetadata.find(m => m.canonical_event_id === eventId);
    if (byId) return byId;
  }

  // 2. Exact name or registered alias match
  const exact = libraryMetadata.find(m => 
    m.name === ruleName || 
    m.aliases?.includes(ruleName)
  );
  if (exact) return exact;

  // 3. Safe normalized match with jurisdiction guard
  const target = simplifyName(ruleName);
  const potentialMatches = libraryMetadata.filter(m => 
    simplifyName(m.name) === target || 
    m.aliases?.some(a => simplifyName(a) === target)
  );

  const matches = potentialMatches.filter(m => {
    if (!m.country && !m.region) return true;
    const libCountry = m.country || m.region;
    const ruleCountryName = COUNTRY_LABELS[countryCode];
    return libCountry === ruleCountryName || libCountry === countryCode;
  });

  if (matches.length === 1) return matches[0];
  
  if (matches.length > 1) {
    const geoMatch = matches.find(m => m.country === COUNTRY_LABELS[countryCode] || m.region === COUNTRY_LABELS[countryCode]);
    if (geoMatch) return geoMatch;
  }

  // 4. Keyword containment match (e.g. "Diwali (Lakshmi Pujan)" contains "Diwali")
  const keywordMatches = libraryMetadata.filter(m => {
     const libName = simplifyName(m.name);
     if (libName.length < 4) return false; 
     const rName = simplifyName(ruleName);
     const isMatch = rName.includes(libName) || libName.includes(rName);
     if (!isMatch) return false;
     
     if (!m.country && !m.region) return true;
     const libCountry = m.country || m.region;
     return libCountry === COUNTRY_LABELS[countryCode] || libCountry === countryCode;
  });
  
  if (keywordMatches.length === 1) return keywordMatches[0];

  return null;
}

/**
 * Validates basic required fields for any data object.
 */
export function validateRequiredFields(obj: any): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!obj) return { valid: false, issues: ["Null object"] };
  if (!obj.name && !obj.topic) issues.push("Missing identity name/topic");
  return { valid: issues.length === 0, issues };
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
      
      let defaultAdvice = "This is a cultural or religious observance. If you're planning a visit or a meeting, it's a good idea to confirm local opening hours or service availability in advance.";
      if (hStatus === 'compulsory') {
        defaultAdvice = "Need to visit a government office or bank? Check the official holiday calendar and the institution's opening hours before you go.";
      } else if (hStatus === 'restricted') {
        defaultAdvice = "This is an optional holiday. It is typically observed by some government and bank employees, while private sector operations usually continue as normal. If you have an appointment, it's best to confirm it in advance.";
      } else if (hStatus === 'unverified') {
        defaultAdvice = "This date is expected to be a holiday but is awaiting official confirmation. Check for government announcements or local updates before making final plans.";
      }
      
      const meta = resolveMetadata(rule.name, cc, canonical_event_id);

      rules.push({
        id: `${rule_id}__CANONICAL`, 
        rule_id,
        source_dataset: 'HOLIDAYS',
        name: rule.name,
        aliases: rule.aliases || [],
        canonical_event_id,
        category: rule.type || 'holiday',
        holiday_status: hStatus,
        link: meta?.link || null,
        description: meta?.description || undefined,
        image: meta?.image || undefined,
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
        provenance: rule.version_info || { version: "v4.2.5", verified_at: "2026-10-28" },
        consequences: { 
          implication: rule.advice?.traveler || defaultAdvice, 
          advice: rule.advice || { traveler: defaultAdvice, study: defaultAdvice, corporate: defaultAdvice },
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
        description: obj.description || meta?.description || undefined,
        jurisdiction: normalizedJurisdiction,
        temporal_kind: obj.temporal_kind || 'standing',
        state: obj.state || 'confirmed',
        confidence,
        evidence,
        holiday_status: obj.holiday_status || 'observance',
        provenance: obj.version_info || { version: "v4.2.5", verified_at: "2026-10-28" },
        consequences: {
          implication: obj.consequences?.advice?.traveler || baseText,
          advice: obj.consequences?.advice || { traveler: baseText, study: baseText, corporate: baseText },
          affected_operations: obj.consequences?.affected_operations || ['admin'],
          severity: obj.consequences?.severity || 'low'
        }
      });
    });
  });

  return rules;
}
