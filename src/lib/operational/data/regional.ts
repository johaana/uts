/**
 * @fileOverview Regional Intelligence.
 * High-fidelity urban movement and cantonal signals.
 * Verified against official government notifications for MH (India) and GE (Switzerland).
 */
import { DateIntelligenceRecord } from '../types';

export const REGIONAL_SIGNALS: Partial<DateIntelligenceRecord>[] = [
  // --- INDIA: MAHARASHTRA ---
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
      dates: { 2026: "2026-09-25", 2027: "2027-09-14" }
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
        traveler: "The climax of Ganesh Chaturthi. Expect significant road closures in Mumbai and Pune. Add 2 hours for airport transfers.",
        study: "Institutional facilities in Mumbai are likely to be inaccessible due to surrounding crowds.",
        corporate: "Severe logistical disruption. Container movement at JNPA may face gate delays."
      },
      affected_operations: ["transport"], 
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
