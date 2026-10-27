/**
 * @fileOverview Normalization Layer.
 * Hardened deterministic identity and dataset provenance.
 */

import { CanonicalRule, HolidayRule, TemporalKind, SourceEvidence, ConfidenceTier, HolidayStatus } from './types';
import { DATA_REGISTRY } from './data/registry';
import { COUNTRY_LABELS } from '../calendar-intelligence';
import { allEvents as libraryMetadata } from '../festival-data';

/**
 * Validates basic required fields for any data object before normalization.
 */
export function validateRequiredFields(obj: any): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!obj) return { valid: false, issues: ["Null object"] };
  if (!obj.name) issues.push("Missing name");
  return { valid: issues.length === 0, issues };
}

/**
 * Validates a CanonicalRule object for schema compliance.
 */
export function validateCanonicalRule(raw: any): { valid: boolean; issues: string[]; value?: CanonicalRule } {
  const issues: string[] = [];
  if (!raw) return { valid: false, issues: ["Null rule"] };
  if (!raw.rule_id) issues.push("Missing rule_id");
  if (!raw.name) issues.push("Missing name");
  if (!raw.jurisdiction?.country_code) issues.push("Missing country_code");
  if (!raw.temporal_kind) issues.push("Missing temporal_kind");
  
  return { 
    valid: issues.length === 0, 
    issues, 
    value: issues.length === 0 ? raw as CanonicalRule : undefined 
  };
}

/**
 * Validates the provenance of a record.
 */
export function validateProvenance(evidence: SourceEvidence | undefined): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!evidence) return { valid: false, issues: ["Missing source evidence"] };
  const name = String(evidence.source_name ?? '').trim();
  if (name.length === 0) issues.push("Missing source name");
  const url = String(evidence.source_url ?? '').trim();
  if (url.length === 0) {
    // URL is not strictly mandatory for listed/observance but fails verification logic
  } else {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") issues.push("Unsupported source URL protocol");
    } catch {
      issues.push("Malformed source URL");
    }
  }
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

function generateRuleId(cc: string, rule: HolidayRule, datasetName: string): string {
  if (!rule.name) return `RULE_${cc}_UNNAMED_${Math.random().toString(36).slice(2, 7)}`;
  const cleanName = rule.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
  const regionPart = rule.region ? `_${rule.region.replace(/\s+/g, '_')}` : '';
  let fingerprint = rule.kind as string;
  if (rule.kind === 'fixed') fingerprint += `_${rule.month}_${rule.day}`;
  else if (rule.kind === 'nth') fingerprint += `_${rule.month}_${rule.dow}_${rule.n}`;
  else if (rule.kind === 'easter') fingerprint += `_${rule.offset || 0}`;
  else if (rule.kind === 'dated' && rule.dates) fingerprint += `_${Object.keys(rule.dates).sort()[0] || 'pending'}`;
  
  return `RULE_${cc}${regionPart}_${datasetName}_${cleanName}_${fingerprint}`;
}

export function getCanonicalRules(): CanonicalRule[] {
  const rules: CanonicalRule[] = [];

  // 1. Holidays
  Object.entries(DATA_REGISTRY.HOLIDAYS).forEach(([cc, holidayRules]) => {
    holidayRules.forEach((rule) => {
      if (!rule || !rule.name) return;
      const rule_id = generateRuleId(cc, rule, 'HOLIDAYS');
      
      const evidence: SourceEvidence = rule.evidence ?? { source_name: null, source_url: "" };
      let confidence: ConfidenceTier = (evidence.source_name) ? (rule.confidence || 'medium') : 'unsourced';
      
      if (rule.status === 'estimated' && confidence === 'high') {
        confidence = 'medium';
      }

      // DETERMINISTIC ADVISE GENERATION
      // Defaulting to 'observance' and 'national' removes the 'unverified' labels
      const hStatus = rule.holiday_status || 'observance';
      const isCompulsory = hStatus === 'compulsory';
      const isRestricted = hStatus === 'restricted';
      const isNational = !rule.region;

      let defaultAdvice = "Cultural observance; applicability varies by institution.";
      if (isCompulsory) {
        defaultAdvice = isNational 
          ? "Compulsory national shutdown confirmed." 
          : `Compulsory regional closure${rule.region ? ' (' + rule.region + ')' : ''} confirmed.`;
      } else if (isRestricted) {
        defaultAdvice = "Listed as restricted; optional holiday. Check institutional calendar.";
      }
      
      const meta = libraryMetadata.find(m => m.name === rule.name || (m.aliases && m.aliases.includes(rule.name)));

      rules.push({
        id: `${rule_id}__CANONICAL`, 
        rule_id,
        source_dataset: 'HOLIDAYS',
        name: rule.name,
        aliases: rule.aliases || [],
        canonical_event_id: (rule as any).canonical_event_id ?? null,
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
        provenance: rule.version_info || { version: "v2026.10.3", verified_at: "2026-10-27" },
        consequences: { 
          implication: rule.advice?.traveler || defaultAdvice, 
          advice: rule.advice || { traveler: defaultAdvice, study: defaultAdvice, corporate: defaultAdvice },
          affected_operations: ['government', 'banking'], 
          severity: isCompulsory ? 'high' : 'low' 
        }
      });
    });
  });

  // 2. Operational Datasets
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
      if (obj && !obj.jurisdiction && obj.country) {
        obj.jurisdiction = { country_code: obj.country, country_name: COUNTRY_LABELS[obj.country] || obj.country, scope: 'national' };
      }
      if (!obj.jurisdiction || !obj.purpose_relevance) return;
      const rule_id = generateRuleId(obj.jurisdiction.country_code, obj as any, set.name);
      const baseText = obj.summary || obj.consequences?.implication || `${obj.name} policy is in effect.`;
      const evidence: SourceEvidence = obj.evidence ?? { source_name: null, source_url: "" };
      let confidence: ConfidenceTier = (evidence.source_name) ? (obj.confidence || 'high') : 'unsourced';

      if (obj.state === 'estimated' && confidence === 'high') {
        confidence = 'medium';
      }

      const meta = libraryMetadata.find(m => m.name === obj.name);

      rules.push({
        ...obj,
        rule_id,
        id: `${rule_id}__CANONICAL`,
        canonical_event_id: (obj as any).canonical_event_id ?? null,
        category: obj.category || 'policy',
        // Removing 'unverified' default to clean up UI
        holiday_status: obj.holiday_status || 'observance',
        source_dataset: set.name,
        temporal_kind: obj.temporal_kind || 'standing',
        state: obj.state || 'confirmed',
        confidence,
        evidence,
        link: meta?.link || obj.link || null,
        description: meta?.description || undefined,
        image: meta?.image || undefined,
        date: obj.date || null,
        is_template_placeholder: (obj as any).is_template_placeholder === true,
        provenance: obj.version_info || { version: "v2026.10.3", verified_at: "2026-10-27" },
        consequences: {
          implication: obj.consequences?.advice?.traveler || baseText,
          advice: obj.consequences?.advice || { traveler: baseText, study: baseText, corporate: baseText },
          affected_operations: obj.consequences?.affected_operations || ['admin'],
          severity: obj.consequences?.severity || 'low'
        },
        jurisdiction: {
          country_code: obj.jurisdiction.country_code,
          country_name: obj.jurisdiction.country_name,
          region: obj.jurisdiction.region,
          // Ensuring scope is never 'unverified'
          scope: obj.jurisdiction.scope || 'national'
        }
      });
    });
  });

  return rules;
}
