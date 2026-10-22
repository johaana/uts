/**
 * @fileOverview Normalization Layer.
 * Hardened deterministic identity and dataset provenance.
 * PHASE 2: Added Smart Linking Map to bridge Intelligence and Library.
 */

import { CanonicalRule, HolidayRule, TemporalKind, SourceEvidence } from './types';
import { DATA_REGISTRY } from './data/registry';
import { COUNTRY_LABELS } from '../calendar-intelligence';
import { expandRecurrence } from './engine';

/**
 * Maps canonical festival names to their library paths.
 */
const LIBRARY_MAP: Record<string, string> = {
  "Republic Day": "/festivals/republic-day",
  "Independence Day": "/festivals/independence-day",
  "Gandhi Jayanti": "/festivals/gandhi-jayanti",
  "Janmashtami": "/festivals/janmashtami",
  "Ganesh Chaturthi": "/festivals/ganesh-chaturthi",
  "Dussehra": "/festivals/dussehra",
  "Diwali": "/festivals/diwali",
  "Holi": "/festivals/holi",
  "Gudi Padwa": "/festivals/gudi-padwa",
  "Eid al-Fitr": "/festivals/eid-al-fitr",
  "Ram Navami": "/festivals/ram-navami",
  "Good Friday": "/festivals/good-friday",
  "Christmas Day": "/festivals/christmas",
  "Anant Chaturdashi (Visarjan)": "/festivals/anant-chaturdashi",
  "Makar Sankranti": "/festivals/makar-sankranti",
  "Pongal": "/festivals/pongal",
  "Bihu": "/festivals/bihu",
  "Vasant Panchami": "/festivals/vasant-panchami",
  "Maha Shivaratri": "/festivals/maha-shivaratri",
  "Lohri": "/festivals/lohri",
  "Raksha Bandhan": "/festivals/raksha-bandhan",
  "Onam": "/festivals/onam",
  "Carnival": "/festivals/carnival",
  "St. Patrick's Day": "/festivals/st-patricks-day",
  "Oktoberfest": "/festivals/oktoberfest",
  "La Tomatina": "/festivals/la-tomatina",
  "Harbin Ice and Snow Festival": "/festivals/harbin-ice-festival",
  "Chinese New Year": "/festivals/chinese-new-year",
  "New Year's Day": "/festivals/new-years-day",
  "Hogmanay": "/festivals/hogmanay",
  "Yi Peng Lantern Festival": "/festivals/yi-peng-lantern-festival",
  "Venice Carnival": "/festivals/venice-carnival",
  "Boryeong Mud Festival": "/festivals/boryeong-mud-festival",
  "Songkran": "/festivals/songkran",
  "Dia de los Muertos": "/festivals/dia-de-los-muertos",
  "Inti Raymi": "/festivals/inti-raymi",
  "Boun Ok Phansa": "/festivals/boun-ok-phansa",
  "Bunya Dreaming": "/festivals/bunya-dreaming",
  "Famadihana": "/festivals/famadihana",
  "Hadaka Matsuri": "/festivals/hadaka-matsuri",
  "Kukur Tihar": "/festivals/kukur-tihar",
  "Tulsi Vivah": "/festivals/tulsi-vivah",
  "Wangala": "/festivals/wangala",
  "Yaoshang": "/festivals/yaoshang",
  "Vat Purnima": "/festivals/vat-purnima",
  "Kojagiri Purnima": "/festivals/kojagiri-purnima",
  "Bhai Dooj": "/blog/raksha-bandhan-the-true-spirit-of-siblinghood",
  "Bhaubeej": "/blog/raksha-bandhan-the-true-spirit-of-siblinghood",
  "Bali Pratipada": "/festivals/diwali",
  "Diwali Padwa": "/festivals/diwali"
};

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
    issues.push("Missing source URL");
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
      return "event";
    default:
      return "event";
  }
}

function generateRuleId(cc: string, rule: HolidayRule): string {
  if (!rule.name) return `RULE_${cc}_UNNAMED_${Math.random().toString(36).slice(2, 7)}`;
  const cleanName = rule.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
  let fingerprint = rule.kind as string;
  if (rule.kind === 'fixed') fingerprint += `_${rule.month}_${rule.day}`;
  else if (rule.kind === 'nth') fingerprint += `_${rule.month}_${rule.dow}_${rule.n}`;
  else if (rule.kind === 'easter') fingerprint += `_${rule.offset || 0}`;
  else if (rule.kind === 'dated' && rule.dates) fingerprint += `_${Object.keys(rule.dates).sort()[0] || 'pending'}`;
  return `RULE_${cc}_${cleanName}_${fingerprint}`;
}

export function validateRequiredFields(rule: any): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!rule.name) issues.push("Missing name");
  if (!rule.kind && !rule.temporal_kind) issues.push("Missing temporal definition");
  if (!rule.jurisdiction?.country_code && !rule.country) issues.push("Missing country/jurisdiction");
  return { valid: issues.length === 0, issues };
}

/**
 * Validates a full CanonicalRule object.
 * Essential for the syncFromGovernance logic in source.ts.
 */
export function validateCanonicalRule(raw: any): { valid: boolean; issues: string[]; value?: CanonicalRule } {
  const issues: string[] = [];
  if (!raw.rule_id) issues.push("Missing rule_id");
  if (!raw.name) issues.push("Missing name");
  if (!raw.jurisdiction?.country_code) issues.push("Missing jurisdiction country_code");
  if (!raw.temporal_kind) issues.push("Missing temporal_kind");
  if (!raw.purpose_relevance || !Array.isArray(raw.purpose_relevance)) issues.push("Missing purpose_relevance");
  
  return { 
    valid: issues.length === 0, 
    issues,
    value: issues.length === 0 ? raw as CanonicalRule : undefined
  };
}

export function getCanonicalRules(): CanonicalRule[] {
  const rules: CanonicalRule[] = [];

  // 1. Holidays
  Object.entries(DATA_REGISTRY.HOLIDAYS).forEach(([cc, holidayRules]) => {
    holidayRules.forEach((rule) => {
      if (!rule || !rule.name) return;
      const rule_id = generateRuleId(cc, rule);
      let date = expandRecurrence(rule, 2026);
      if (!date && rule.kind === 'dated' && rule.dates) {
        const availableDates = Object.values(rule.dates);
        if (availableDates.length > 0) date = availableDates[0] as string;
      }
      if (!date) return;
      const evidence: SourceEvidence = rule.evidence ?? { source_name: null, source_url: "" };
      const confidence = (evidence.source_name) ? (rule.confidence || 'medium') : 'unsourced';
      const defaultAdvice = "Authoritative public holiday. Expect mandatory commercial and administrative shutdowns across the jurisdiction.";
      
      const link = LIBRARY_MAP[rule.name] || null;

      rules.push({
        id: `${rule_id}__CANONICAL`, 
        rule_id,
        source_dataset: 'HOLIDAYS',
        name: rule.name,
        aliases: rule.aliases || [],
        category: rule.type || 'holiday',
        link,
        date,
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
        is_template_placeholder: (rule as any).is_template_placeholder === true,
        consequences: { 
          implication: defaultAdvice, 
          advice: rule.advice || { traveler: defaultAdvice, study: defaultAdvice, corporate: defaultAdvice },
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
        obj.jurisdiction = { country_code: obj.country, country_name: COUNTRY_LABELS[obj.country] || obj.country, scope: 'national' };
      }
      if (!obj.jurisdiction || !obj.purpose_relevance) return;
      const rule_id = obj.id || obj.name;
      const baseText = obj.summary || obj.consequences?.implication || `${obj.name} policy is in effect.`;
      const evidence: SourceEvidence = obj.evidence ?? { source_name: null, source_url: "" };
      const confidence = (evidence.source_name) ? (obj.confidence || 'high') : 'unsourced';
      const link = LIBRARY_MAP[obj.name] || obj.link || null;

      rules.push({
        ...obj,
        rule_id,
        id: `${rule_id}__CANONICAL`,
        category: obj.category || 'policy',
        source_dataset: set.name,
        temporal_kind: obj.temporal_kind || 'standing',
        state: obj.state || 'confirmed',
        confidence,
        evidence,
        link,
        date: obj.date || null,
        is_template_placeholder: (obj as any).is_template_placeholder === true,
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
