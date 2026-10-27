/**
 * @fileOverview Regional Intelligence.
 * High-fidelity urban movement signals.
 * Data Correction: Reconciled Naraka Chaturdashi (Maharashtra) for 2026.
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
    confidence: "high", 
    evidence: { 
      source_name: "Maharashtra Government, Public Holiday Notification 2026", 
      source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "Massive urban movement impact in Mumbai/Pune due to immersion processions.",
      advice: {
        traveler: "The climax of Ganesh Chaturthi. Expect significant road closures and limited public transport access in Mumbai and Pune. Add 2 hours for airport transfers.",
        study: "Institutional facilities in Mumbai are likely to be inaccessible due to surrounding crowds.",
        corporate: "Severe logistical disruption. Container movement at JNPA may face gate delays due to urban road restrictions."
      },
      affected_operations: ["transport"], 
      severity: "high" 
    }
  },
  { 
    id: "REG_IN_MH_NARAKA", 
    name: "Naraka Chaturdashi (Diwali Start)", 
    category: "regional",
    aliases: ["Choti Diwali"],
    canonical_event_id: "IN_DIWALI_NARAKA_CHATURDASHI",
    jurisdiction: { country_code: "IN", country_name: "India", region: "Maharashtra", scope: "regional" },
    purpose_relevance: ["travel", "business", "workforce"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Naraka Chaturdashi",
      type: "regional",
      status: "confirmed",
      purpose_relevance: ["travel", "business", "workforce"],
      dates: { 2026: "2026-11-07" }
    },
    state: "confirmed",
    confidence: "high",
    holiday_status: "observance", 
    evidence: { 
      source_name: "Drik Panchang — Mumbai Calculation 2026", 
      source_url: "https://www.drikpanchang.com/panchang/day-panchang.html?date=07%2F11%2F2026&geoname-id=1275339",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "The religious beginning of the Diwali sequence in Maharashtra. Note: This is an observance; banks and government offices remain open today.",
      advice: {
        traveler: "The start of the main Diwali sequence. Markets will be highly active. While government offices are open, some private firms may grant seasonal leave.",
        study: "Normal academic operations for most institutions; verify school-specific breaks.",
        corporate: "Operational working day. No mandatory banking or market closure confirmed for this date."
      },
      affected_operations: ["transport"], 
      severity: "low" 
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
    holiday_status: "compulsory",
    evidence: { 
      source_name: "Maharashtra Government, Public Holiday Notification 2026", 
      source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "Statutory public holiday in Maharashtra. State government offices and banks closed under Negotiable Instruments Act.",
      advice: {
        traveler: "A day of community and family visits in Maharashtra. Public transport follows restricted holiday schedules.",
        study: "State-level institutions and schools in Maharashtra are closed.",
        corporate: "Mandatory closure for state offices and banks in Maharashtra. Normal operations continue in other Indian states."
      },
      affected_operations: ["admin", "banking"], 
      severity: "high" 
    }
  }
];
