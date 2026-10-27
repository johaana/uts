/**
 * @fileOverview SYNTHETIC TEST FIXTURE
 * 
 * IMPORTANT: TEST ONLY — NOT PRODUCTION DATA.
 * This file is for internal validation of the query-to-result pipeline only.
 * It must NEVER be imported by the production UI.
 */

import { DateIntelligenceRecord } from './types';

export const SYNTHETIC_TEST_RECORDS: DateIntelligenceRecord[] = [
  {
    id: "TEST_RECOVERY_2026_IN",
    rule_id: "RULE_IN_TEST",
    source_dataset: "TEST_FIXTURE",
    date: "2026-11-08",
    name: "Diwali (National Closure)",
    category: "holiday",
    holiday_status: "compulsory",
    jurisdiction: {
      country_code: "IN",
      country_name: "India",
      scope: "national"
    },
    purpose_relevance: ["travel", "business", "logistics"],
    temporal_kind: "event",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "Gazette of India",
      source_url: "https://example.com/test",
      last_checked: "2026-09-01"
    },
    consequences: {
      implication: "Total market and government office closure.",
      advice: {
        traveler: "Total market and government office closure.",
        study: "Total market and government office closure.",
        corporate: "Total market and government office closure."
      },
      affected_operations: ["banking", "shipping"],
      severity: "high"
    }
  }
];
