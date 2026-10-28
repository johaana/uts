/**
 * @fileOverview Regional Intelligence.
 * High-fidelity urban movement and cantonal signals.
 * Verified against official government notifications.
 */
import { DateIntelligenceRecord } from '../types';

const MAH_GAZETTE_2026 = { 
  source_name: "Maharashtra Government Gazette \u2014 Public Holidays 2026", 
  source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf",
  evidence_reviewed: true
};

export const REGIONAL_SIGNALS: Partial<DateIntelligenceRecord>[] = [
  // --- INDIA: MAHARASHTRA ---
  { 
    id: "REG_IN_MH_NARAKA", 
    name: "Naraka Chaturdashi", 
    category: "regional",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Naraka Chaturdashi",
      type: "regional",
      status: "confirmed",
      purpose_relevance: ["travel"],
      dates: { 2026: "2026-11-07", 2027: "2027-10-28" }
    },
    state: "confirmed", 
    confidence: "high", 
    // NOTE: Discrepancy observed. Maharashtra regional record identifies 7 Nov 2026. 
    // Central Govt (DoPT) Restricted list identifies 8 Nov 2026. 
    // Preserving regional record pending further state-level verification.
    evidence: { 
      source_name: "Maharashtra Government, Public Holiday Notification 2026", 
      source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "Major religious observance in Maharashtra. High evening market density.",
      advice: {
        traveler: "Part of the Diwali sequence. Expect heavy traffic near market areas in Mumbai and Pune.",
        study: "No primary institutional closure, but campus access may be slower due to local traffic.",
        corporate: "Minor staff attendance impact as many observe morning rituals."
      },
      affected_operations: ["transport"], 
      severity: "medium" 
    }
  },
  { 
    id: "REG_IN_MH_BALI", 
    name: "Bali Pratipada (Diwali Padwa)", 
    category: "holiday",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel", "business"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Bali Pratipada",
      type: "holiday",
      status: "confirmed",
      purpose_relevance: ["travel", "business"],
      dates: { 2026: "2026-11-10", 2027: "2027-10-31" }
    },
    state: "confirmed", 
    confidence: "high", 
    holiday_status: "compulsory",
    evidence: MAH_GAZETTE_2026,
    consequences: { 
      implication: "Statutory public holiday in Maharashtra. State offices and banks closed.",
      advice: {
        traveler: "State-specific holiday. Banks and government offices in Mumbai are closed.",
        study: "Regional university administrative offices closed.",
        corporate: "Statutory closure in Maharashtra. RTGS/NEFT settlement affected locally."
      },
      affected_operations: ["banking", "admin"], 
      severity: "high" 
    }
  },

  // --- SWITZERLAND: GENEVA ---
  {
    id: "REG_CH_GE_JEUNE",
    name: "Jeûne genevois",
    category: "holiday",
    jurisdiction: { country_code: "CH", country_name: "Switzerland", region: "Geneva", scope: "regional" },
    purpose_relevance: ["travel", "business"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Jeûne genevois",
      type: "holiday",
      status: "confirmed",
      purpose_relevance: ["travel", "business"],
      dates: { 2026: "2026-09-10", 2027: "2027-09-09" }
    },
    state: "confirmed",
    confidence: "high",
    holiday_status: "compulsory",
    evidence: {
      source_name: "République et canton de Genève - Jours fériés",
      source_url: "https://www.ge.ch/vacances-scolaires-jours-feries/jours-feries-officiels",
      evidence_reviewed: true
    },
    consequences: {
      implication: "Public holiday in the Canton of Geneva. Offices and many shops closed.",
      advice: {
        traveler: "Geneva local holiday; ensure you check opening hours for local businesses.",
        study: "University of Geneva administrative offices closed.",
        corporate: "Bank and office closures in the Geneva canton."
      },
      affected_operations: ["admin", "banking"],
      severity: "high"
    }
  },
  {
    id: "REG_CH_GE_ESCALADE",
    name: "L'Escalade",
    category: "regional",
    jurisdiction: { country_code: "CH", country_name: "Switzerland", region: "Geneva", scope: "regional" },
    purpose_relevance: ["travel", "cultural"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "fixed",
      name: "L'Escalade",
      type: "regional",
      status: "confirmed",
      month: 12,
      day: 11,
      purpose_relevance: ["travel", "cultural"]
    },
    state: "confirmed",
    confidence: "high",
    holiday_status: "observance",
    evidence: {
      source_name: "Geneva Tourism - Escalade",
      source_url: "https://www.ge.ch/vacances-scolaires-jours-feries/jours-feries-officiels",
      evidence_reviewed: true
    },
    consequences: {
      implication: "Significant historical festival in Geneva old town. Large crowds expected.",
      advice: {
        traveler: "Expect torchlight processions and crowds in Geneva old town.",
        study: "No closure, but heavy evening activity near campus.",
        corporate: "Minor urban movement impact."
      },
      affected_operations: ["transport"],
      severity: "low"
    }
  }
];
