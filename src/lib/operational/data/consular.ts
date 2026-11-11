/**
 * @fileOverview Authoritative Consular & Visa Office Registry.
 * Captures "Double-Observance" logic for major diplomatic missions.
 */
import { DateIntelligenceRecord } from '../types';

export const CONSULAR_INTELLIGENCE: Partial<DateIntelligenceRecord>[] = [
  {
    id: "CONS_US_INDIA",
    name: "U.S. Mission to India (Visa Services)",
    category: "policy",
    jurisdiction: { country_code: "IN", country_name: "India", scope: "institutional" },
    purpose_relevance: ["study", "business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { 
      source_name: "U.S. Embassy & Consulates in India", 
      source_url: "https://in.usembassy.gov/holiday-calendar/",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "The U.S. Embassy and Consulates in India follow a combined US and Indian holiday list.", 
      advice: {
        traveler: "No impact on general travel.",
        study: "Critical for Visa Interviews. The U.S. Mission observes BOTH U.S. federal and Indian public holidays. A day that is a working day in India may still see the Embassy closed for a U.S. holiday like Columbus Day.",
        corporate: "Plan consular document processing with a dual-calendar buffer; check for U.S. federal holiday closures."
      },
      affected_operations: ["visa", "consular"], 
      severity: "high" 
    }
  },
  {
    id: "CONS_UK_INDIA",
    name: "British High Commission (India)",
    category: "policy",
    jurisdiction: { country_code: "IN", country_name: "India", scope: "institutional" },
    purpose_relevance: ["study", "business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { 
      source_name: "GOV.UK - British High Commission New Delhi", 
      source_url: "https://www.gov.uk/world/organisations/british-high-commission-new-delhi/about/holiday-calendar",
      evidence_reviewed: true
    },
    consequences: { 
      implication: "UK missions in India observe a mixture of British and Indian holidays.", 
      advice: {
        traveler: "No impact on general travel.",
        study: "Visa application centers (VFS) and the High Commission follow a combined holiday list. Ensure you verify the mission's specific calendar before booking travel for biometrics.",
        corporate: "Processing times for business visas will be extended during combined UK/Indian holiday periods."
      },
      affected_operations: ["visa", "consular"], 
      severity: "high" 
    }
  }
];
