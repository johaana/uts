/**
 * @fileOverview Canonical Data Types for Utsavs Operational Intelligence.
 * Updated for Phase 6 Governance and Uncertainty states.
 */

export type TemporalKind =
  | "event"      // Single date occurrence
  | "period"     // Interval with start and end
  | "standing"   // Policy/condition in force over time
  | "recurring"  // Rules expanded at query time (fixed/nthWeekday/easter)
  | "dated"      // Explicit date maps expanded at query time
  | "estimated"; // Lunar/Hijri dates requiring observation

export type RuleKind = "fixed" | "nth" | "dated" | "easter";

export type ObservedStrategy = 
  | "none"
  | "if_sunday_then_monday"
  | "if_weekend_then_monday"
  | "us_federal"; 

export type ConfidenceTier = 
  | "high" 
  | "medium" 
  | "provisional" 
  | "estimated" 
  | "listed" 
  | "reference" 
  | "unsourced"
  | "unverified";

export type DateState = 
  | "confirmed" 
  | "declared" 
  | "provisional" 
  | "estimated" 
  | "annual_calendar_pending"
  | "lunar_estimate"
  | "proposed"
  | "awaiting_verification";

/** 
 * Distinguishes the operational impact of a holiday.
 */
export type HolidayStatus = "compulsory" | "restricted" | "optional" | "observance" | "unverified";

export type OperationalCategory = 
  | "holiday" 
  | "regional" 
  | "institutional" 
  | "business_travel" 
  | "banking" 
  | "market" 
  | "customs" 
  | "student_risk" 
  | "global_expansion"
  | "policy";

export type UserPurpose = "travel" | "business" | "study" | "workforce" | "logistics";

export interface SourceEvidence {
  source_name: string | null;
  source_url: string;
  link_label?: string;
  last_checked?: string;
  evidence_reviewed?: boolean;
}

export interface Institution {
  id: string;
  name: string;
  country: string;
  type: string;
  regular_hours?: string;
  hours_source?: string;
}

/**
 * Shared Editorial Registry Model (Phase B)
 * Encapsulates the "Human Story" and practical intelligence.
 */
export interface EditorialContent {
  id: string;
  canonical_event_id: string | null;
  slug: string;
  title: string;
  aliases: string[];
  country_code: string | null; // NULL implies global/unambiguous
  subdivision_codes?: string[];
  content_scope: "global" | "national" | "regional" | "local";
  cultural_story: string;
  additional_insight?: string; 
  practical_tips?: string;
  short_summary?: string;
  source_references?: string[];
  language: string;
  editorial_status: "draft" | "reviewed" | "published";
  last_reviewed_at: string;
}

export interface HolidayRule {
  kind: RuleKind;
  name: string;
  aliases?: string[];
  type: OperationalCategory;
  status: DateState;
  holiday_status?: HolidayStatus;
  purpose_relevance: UserPurpose[];
  confidence?: ConfidenceTier;
  evidence?: SourceEvidence;
  month?: number;
  day?: number;
  dow?: number;
  n?: number;
  offset?: number; 
  dates?: Record<number, string>;
  region?: string;
  is_template_placeholder?: boolean;
  observed_strategy?: ObservedStrategy;
  canonical_event_id?: string | null;
  version_info?: {
    version: string;
    verified_at: string;
    changed_from?: string;
    change_reason?: string;
  };
  advice?: {
    traveler: string;
    study: string;
    corporate: string;
  };
}

export interface CanonicalRule {
  id: string;
  rule_id: string; 
  source_dataset: string; 
  name: string;
  aliases?: string[];
  canonical_event_id?: string | null;
  category: OperationalCategory;
  holiday_status: HolidayStatus;
  link?: string | null;
  date?: string | null;
  description?: string;
  image?: string;
  jurisdiction: {
    country_code: string;
    country_name: string;
    region?: string;
    scope: "national" | "regional" | "local" | "institutional" | "unverified";
  };
  institution?: Institution;
  purpose_relevance: UserPurpose[];
  temporal_kind: TemporalKind;
  state: DateState;
  confidence: ConfidenceTier;
  evidence: SourceEvidence;
  valid_from?: string; 
  valid_to?: string;   
  rule_definition?: HolidayRule;
  is_template_placeholder?: boolean;
  editorial_data?: EditorialContent;
  provenance?: {
    version: string;
    verified_at: string;
    changed_from?: string;
    change_reason?: string;
  };
  consequences: {
    implication: string;
    advice?: {
      traveler: string;
      study: string;
      corporate: string;
    };
    affected_operations: string[];
    severity: "low" | "medium" | "high";
  };
}

export interface DateIntelligenceRecord extends CanonicalRule {
  date: string; 
  end_date?: string; 
  is_observed?: boolean;
  nominal_date?: string;
  observed_of?: string;
}

export interface OperationalQuery {
  destination: string;
  startDate: string; 
  endDate: string;   
  purpose: UserPurpose;
  activity?: string;
  include?: {
    events?: boolean;
    standing?: boolean;
  };
}

export interface OperationalResult {
  status: 'results_found' | 'no_matching_records' | 'source_unavailable' | 'error';
  records: DateIntelligenceRecord[];
  query_context: OperationalQuery;
  metadata: {
    timestamp: string;
    source_connected: boolean;
    version?: string;
    now_resolved: string;
    coverage?: 'not_yet_verified' | 'partial' | 'verified_pilot';
    year_coverage?: number[];
  };
}

export interface ReconciliationReport {
  timestamp: string;
  measured: {
    physical_raw_records: number;
    accepted_records: number;
    rejected_records: number;
    duplicate_rule_ids: number;
    records_missing_source_name: number;
    records_missing_source_url: number;
    invalid_evidence_records: number;
    records_missing_required_fields: number;
    jurisdictions_count: number;
    total_canonical_rules: number;
    dataset_breakdown: Record<string, any>;
    firestore_fetched: number;
    accepted_overrides: number;
    rejected_overrides_count: number;
  };
}
