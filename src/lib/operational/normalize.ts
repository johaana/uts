/**
 * @fileOverview Normalization Layer.
 * Hardened deterministic identity and dataset provenance.
 */

import { CanonicalRule, HolidayRule, TemporalKind, SourceEvidence, UserPurpose } from './types';
import { DATA_REGISTRY } from './data/registry';
import { COUNTRY_LABELS } from '../calendar-intelligence';
import { expandRecurrence } from './engine';

/**
 * Validates the provenance of a record.
 * A valid URL alone does not imply verification.
 */
export function validateProvenance(evidence: SourceEvidence | undefined): { valid: boolean; issues: string[] } {
  const issues: string[] = [];

  if (!evidence) {
    return { valid: false, issues: ["Missing source evidence"] };
  }

  const name = String(evidence.source_name ?? '').trim();
  if (name.length === 0) {
    issues.push("Missing source name");
  }

  const url = String(evidence.source_url ?? '').trim();
  if (url.length === 0) {
    issues.push("Missing source URL");
  } else {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        issues.push("Unsupported source URL protocol");
      }
    } catch {
      issues.push("Malformed source URL");
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

/**
 * Maps the internal rule kind to the public TemporalKind.
 * Does not infer recurrence from a date alone.
 */
export function mapTemporalKind(rule: HolidayRule): TemporalKind {
  switch (rule.kind) {
    case "fixed":
    case "nth":
    case "easter":
      return "recurring";
    case "dated":
      return "event";
    default:
      return "event";
  }
}

function generateRuleId(cc: string, rule: HolidayRule): string {
  if (!rule.name) return `RULE_${cc}_UNNAMED_${Math.random().toString(36).slice(2, 7)}`;
  const cleanName = rule.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
  let fingerprint = rule.kind as string;
  
  if (rule.kind === 'fixed') {
    fingerprint += `_${rule.month}_${rule.day}`;
  } else if (rule.kind === 'nth') {
    fingerprint += `_${rule.month}_${rule.dow}_${rule.n}`;
  } else if (rule.kind === 'easter') {
    fingerprint += `_${rule.offset || 0}`;
  } else if (rule.kind === 'dated' && rule.dates) {
    const firstYear = Object.keys(rule.dates).sort()[0] || 'pending';
    fingerprint += `_${firstYear}`;
  }

  return `RULE_${cc}_${cleanName}_${fingerprint}`;
}

/**
 * Validates core identity fields.
 */
export function validateRequiredFields(rule: any): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!rule.name) issues.push("Missing name");
  if (!rule.kind && !rule.temporal_kind) issues.push("Missing temporal definition");
  if (!rule.jurisdiction?.country_code && !rule.country) issues.push("Missing country/jurisdiction");
  return { valid: issues.length === 0, issues };
}

/**
 * Validates an incoming data object against the CanonicalRule schema.
 */
export function validateCanonicalRule(data: any): { valid: boolean; issues: string[]; value?: CanonicalRule } {
  const issues: string[] = [];
  if (!data.rule_id) issues.push("Missing rule_id");
  if (!data.name) issues.push("Missing name");
  if (!data.jurisdiction?.country_code) issues.push("Missing jurisdiction.country_code");
  if (!data.temporal_kind) issues.push("Missing temporal_kind");
  if (!data.purpose_relevance || !Array.isArray(data.purpose_relevance)) issues.push("Missing purpose_relevance array");
  
  return {
    valid: issues.length === 0,
    issues,
    value: issues.length === 0 ? data as CanonicalRule : undefined
  };
}

export function getCanonicalRules(): CanonicalRule[] {
  const rules: CanonicalRule[] = [];

  // 1. Holidays - 92 Jurisdictions
  Object.entries(DATA_REGISTRY.HOLIDAYS).forEach(([cc, holidayRules]) => {
    holidayRules.forEach((rule) => {
      if (!rule || !rule.name) return;
      const rule_id = generateRuleId(cc, rule);
      
      let date = expandRecurrence(rule, 2026);
      if (!date && rule.kind === 'dated' && rule.dates) {
        const availableDates = Object.values(rule.dates);
        if (availableDates.length > 0) date = availableDates[0];
      }

      if (!date) return;

      const evidence: SourceEvidence = rule.evidence ?? {
        source_name: null,
        source_url: ""
      };

      // Honesty: Force 'unsourced' if evidence name is missing.
      const confidence = (evidence.source_name) ? (rule.confidence || 'medium') : 'unsourced';

      const defaultAdvice = "Public holiday. Expect government office and bank closures.";

      rules.push({
        id: `${rule_id}__CANONICAL`, 
        rule_id,
        source_dataset: 'HOLIDAYS',
        name: rule.name,
        category: rule.type || 'holiday',
        jurisdiction: { 
          country_code: cc, 
          country_name: COUNTRY_LABELS[cc] || cc, 
          scope: rule.state === 'regional' ? 'regional' : 'national' 
        },
        purpose_relevance: rule.purpose_relevance || ["travel", "business", "study", "workforce", "logistics"],
        temporal_kind: mapTemporalKind(rule),
        state: rule.status || 'confirmed',
        confidence,
        evidence,
        rule_definition: rule,
        date,
        consequences: { 
          implication: defaultAdvice, 
          advice: rule.advice || {
            traveler: defaultAdvice,
            study: defaultAdvice,
            corporate: defaultAdvice
          },
          affected_operations: ['government', 'banking'], 
          severity: 'medium' 
        }
      });
    });
  });

  // 2. Operational Datasets
  const datasets = [
    { name: 'REGIONAL_INTELLIGENCE', data: DATA_REGISTRY.REGIONAL_INTELLIGENCE },
    { name: 'STUDENT_INTEL_EXTRA', data: DATA_REGISTRY.STUDENT_INTEL_EXTRA },
    { name: 'STUDY_INSTITUTIONAL_TIMING', data: DATA_REGISTRY.STUDY_INSTITUTIONAL_TIMING },
    { name: 'CORPORATE_INTELLIGENCE', data: DATA_REGISTRY.CORPORATE_INTELLIGENCE },
    { name: 'CORPORATE_TRAVEL_INTEL', data: DATA_REGISTRY.CORPORATE_TRAVEL_INTELLIGENCE_DATA },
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
        obj.jurisdiction = {
          country_code: obj.country,
          country_name: COUNTRY_LABELS[obj.country] || obj.country,
          scope: 'national'
        };
      }

      if (!obj.jurisdiction || !obj.purpose_relevance) return;
      
      const rule_id = obj.id || obj.name;
      const baseText = obj.summary || obj.consequences?.implication || `${obj.name} policy is in effect.`;
      const evidence: SourceEvidence = obj.evidence ?? { source_name: null, source_url: "" };
      const confidence = (evidence.source_name) ? (obj.confidence || 'high') : 'unsourced';

      rules.push({
        ...obj,
        rule_id,
        category: obj.category || 'policy',
        source_dataset: set.name,
        temporal_kind: obj.temporal_kind || 'standing',
        state: obj.state || 'confirmed',
        confidence,
        evidence,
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