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
    confidence: "medium", 
    evidence: { source_name: "Maharashtra Traffic Police Advisory", source_url: "https://trafficpolicemumbai.maharashtra.gov.in/" },
    consequences: { 
      implication: "Massive urban movement impact in Mumbai/Pune due to immersion processions.",
      advice: {
        traveler: "The climax of Ganesh Chaturthi. Expect significant road closures and limited public transport access in Mumbai and Pune. Tip: Avoid cross-town travel during the late afternoon; use the Metro where available.",
        study: "Institutional facilities in Mumbai are likely to be inaccessible due to surrounding crowds.",
        corporate: "Severe logistical disruption. Container movement at JNPA may face gate delays."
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
    holiday_status: "observance", // NOT a public holiday per 2026 Maharashtra Gazette
    evidence: { 
      source_name: "Heavy Water Board 2026 Holiday List (Vadodara/Regional)", 
      source_url: "https://www.hwb.gov.in/holiday-list-0" 
    },
    consequences: { 
      implication: "The religious beginning of the Diwali sequence. Note: This is an observance; Maharashtra statutory public holidays for Diwali are 8 Nov and 10 Nov.",
      advice: {
        traveler: "The start of the main Diwali sequence. Markets will be highly active. While government offices are open, many private firms may grant seasonal leave. Tip: Expect heavy local traffic in market areas.",
        study: "Normal academic operations for most institutions; verify school-specific breaks.",
        corporate: "Operational working day. No mandatory banking or market closure."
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
      source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" 
    },
    consequences: { 
      implication: "Statutory public holiday in Maharashtra. State government offices and banks closed under Negotiable Instruments Act.",
      advice: {
        traveler: "A day of community and family visits. Public transport in Maharashtra follows holiday schedules. Tip: Most neighborhood shops will be closed in the first half of the day.",
        study: "State-level institutions and schools in Maharashtra are closed.",
        corporate: "Full commercial shutdown in Maharashtra and Gujarat. Logistics and port gate operations will be minimal."
      },
      affected_operations: ["admin", "banking"], 
      severity: "high" 
    }
  }
];
