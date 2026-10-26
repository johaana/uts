/**
 * @fileOverview Regional Intelligence.
 * High-fidelity urban movement signals restored from authoritative fragments.
 */
import { DateIntelligenceRecord } from '../types';

export const REGIONAL_SIGNALS: Partial<DateIntelligenceRecord>[] = [
  { 
    id: "REG_IN_MH_ANANT", 
    name: "Anant Chaturdashi (Visarjan)", 
    category: "regional",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel", "logistics"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Anant Chaturdashi (Visarjan)",
      type: "regional",
      status: "confirmed",
      purpose_relevance: ["travel", "logistics"],
      dates: { 2026: "2026-09-25", 2027: "2027-09-14", 2028: "2028-09-03" }
    },
    state: "confirmed", 
    confidence: "medium", 
    evidence: { source_name: "Maharashtra Traffic Police", source_url: "https://trafficpolicemumbai.maharashtra.gov.in/" },
    consequences: { 
      implication: "Massive urban movement impact in Mumbai/Pune due to immersion processions.",
      advice: {
        traveler: "Expect significant road closures and limited public transport access in Mumbai and Pune.",
        study: "Institutional facilities in Mumbai are likely to be inaccessible.",
        corporate: "Severe logistical disruption."
      },
      affected_operations: ["transport"], 
      severity: "high" 
    }
  },
  { 
    id: "REG_IN_MH_NARAKA", 
    name: "Naraka Chaturdashi (Diwali Variant)", 
    category: "holiday",
    canonical_event_id: "IN_DIWALI_NARAKA_CHATURDASHI",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel", "business", "workforce"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Naraka Chaturdashi",
      type: "holiday",
      status: "confirmed",
      purpose_relevance: ["travel", "business", "workforce"],
      dates: { 2026: "2026-11-07" }
    },
    state: "confirmed",
    confidence: "medium",
    evidence: { source_name: "DoPT OM Local Provision", source_url: "" },
    consequences: { 
      implication: "Observed in many Maharashtra state and central offices as the primary Diwali holiday start.",
      advice: {
        traveler: "High density human pyramids. Expect localized traffic diversions in Mumbai.",
        study: "State-level institutions and schools in Maharashtra are closed.",
        corporate: "Regional banking in Mumbai suspended."
      },
      affected_operations: ["admin", "banking"], 
      severity: "medium" 
    }
  },
  { 
    id: "REG_IN_MH_BALI_PRATIPADA", 
    name: "Diwali (Bali Pratipada)", 
    category: "holiday",
    canonical_event_id: "IN_DIWALI_BALI_PRATIPADA",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel", "business", "workforce"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Diwali (Bali Pratipada)",
      type: "holiday",
      status: "confirmed",
      purpose_relevance: ["travel", "business", "workforce"],
      dates: { 2026: "2026-11-10" }
    },
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Maharashtra Government, Public Holiday Notification 2026", 
      source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" 
    },
    consequences: { 
      implication: "Public holiday in Maharashtra. State government offices and banks closed.",
      advice: {
        traveler: "Public transport in Maharashtra may follow holiday schedules.",
        study: "State-level institutions and schools in Maharashtra are closed.",
        corporate: "Commercial shutdown in Maharashtra."
      },
      affected_operations: ["admin", "banking"], 
      severity: "medium" 
    }
  }
];
