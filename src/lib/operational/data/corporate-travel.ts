/**
 * @fileOverview Corporate Travel Records.
 * Verified and Sourced Business Entry Policies for 48 jurisdictions.
 * Enforces evidence-reviewed status for public visibility.
 */
import { DateIntelligenceRecord } from '../types';

export const CORPORATE_TRAVEL_INTELLIGENCE_DATA: Partial<DateIntelligenceRecord>[] = [
  { 
    id: "CORP_US_B1_Business", 
    name: "B-1 / ESTA Business Route", 
    category: "policy",
    jurisdiction: { country_code: "US", country_name: "United States", scope: "national" },
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "U.S. Dept of State — Business Visa", 
      source_url: "https://travel.state.gov/content/travel/en/us-visas/business.html",
      evidence_reviewed: true 
    },
    consequences: { 
      implication: "Standard business visit rules apply. ESTA available for qualifying VWP citizens. Note: Limited to specific activities like meetings and negotiations.", 
      affected_operations: ["visa"], 
      severity: "medium" 
    }
  },
  { 
    id: "CORP_GB_Standard_Visitor", 
    name: "Standard Visitor Route", 
    category: "policy",
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "national" },
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "UK Home Office — Standard Visitor", 
      source_url: "https://www.gov.uk/standard-visitor",
      evidence_reviewed: true 
    },
    consequences: { 
      implication: "Business activities permitted under visitor status. Electronic Travel Authorisation (ETA) requirements expanding for non-visa nationals.", 
      affected_operations: ["visa"], 
      severity: "medium" 
    }
  },
  { 
    id: "CORP_AF_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "AF", country_name: "Afghanistan", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "MFA Afghanistan — Business Visa", 
      source_url: "https://mfa.gov.af/en/page/38994",
      evidence_reviewed: true 
    },
    consequences: { implication: "Business visa required. Specific invitation rules apply; check current consular status before travel.", affected_operations: ["visa"], severity: "high" } 
  },
  { 
    id: "CORP_AL_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "AL", country_name: "Albania", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "MEFA Albania — Visa Regime", 
      source_url: "https://punetejashtme.gov.al/en/regjimi-i-vizave-per-te-huajt/",
      evidence_reviewed: true 
    },
    consequences: { implication: "Entry depends on nationality. E-visa options available for qualifying travelers.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_DZ_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "DZ", country_name: "Algeria", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Ministry of Foreign Affairs Algeria — Consular", 
      source_url: "https://www.mfa.gov.dz/",
      evidence_reviewed: true 
    },
    consequences: { implication: "Consular business visa required for most nationalities. Plan for significant lead times.", affected_operations: ["visa"], severity: "high" } 
  },
  { 
    id: "CORP_AD_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "AD", country_name: "Andorra", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Govern d'Andorra — Travel to Andorra", 
      source_url: "https://www.govern.ad/en/ministries-and-secretaries-of-state/ministry-of-foreign-affairs/travel-to-andorra",
      evidence_reviewed: true 
    },
    consequences: { implication: "Schengen rules effectively apply via France/Spain transit. No separate Andorra visa required.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_AU_BIZ", 
    name: "Business Visitor Stream (Subclass 600)", 
    category: "policy", 
    jurisdiction: { country_code: "AU", country_name: "Australia", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "DHA Australia — Business Visitor Stream", 
      source_url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/business-visitor-stream",
      evidence_reviewed: true 
    },
    consequences: { implication: "Specific business visitor stream required. Ordinary work for Australian businesses not permitted under this status.", affected_operations: ["visa"], severity: "high" } 
  },
  { 
    id: "CORP_AT_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "AT", country_name: "Austria", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "BMEIA Austria — Entry and Residence", 
      source_url: "https://www.bmeia.gv.at/en/travel-stay/entry-and-residence-in-austria/",
      evidence_reviewed: true 
    },
    consequences: { implication: "Schengen business visa or visa-waiver rules apply for meetings and trade fairs.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_AZ_BIZ", 
    name: "e-Visa Business Route", 
    category: "policy", 
    jurisdiction: { country_code: "AZ", country_name: "Azerbaijan", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Official e-Visa portal Azerbaijan (ASAN)", 
      source_url: "https://evisa.gov.az/en/",
      evidence_reviewed: true 
    },
    consequences: { implication: "ASAN e-Visa available for business visits for qualifying countries.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_BD_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "BD", country_name: "Bangladesh", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Bangladesh Official Visa Portal", 
      source_url: "https://visa.gov.bd/",
      evidence_reviewed: true 
    },
    consequences: { implication: "Business visa required; invitation letter usually mandatory from a local counterpart.", affected_operations: ["visa"], severity: "high" } 
  },
  { 
    id: "CORP_BE_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "BE", country_name: "Belgium", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Belgium Immigration Office — Foreigners", 
      source_url: "https://dofi.ibz.be/en",
      evidence_reviewed: true 
    },
    consequences: { implication: "Schengen harmonised rules for business stays apply. Biometrics required for visa applicants.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_BR_BIZ", 
    name: "Business Entry Policy (VIVIS)", 
    category: "policy", 
    jurisdiction: { country_code: "BR", country_name: "Brazil", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Brazil Consular Portal", 
      source_url: "https://www.gov.br/mre/pt-br/assuntos/portal-consular",
      evidence_reviewed: true 
    },
    consequences: { implication: "VIVIS visa covers business meetings. Reciprocity rules apply to some nationalities regarding fee and duration.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_CA_BIZ", 
    name: "Business Visitor Route", 
    category: "policy", 
    jurisdiction: { country_code: "CA", country_name: "Canada", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "IRCC Canada — Visit on Business", 
      source_url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
      evidence_reviewed: true 
    },
    consequences: { implication: "eTA or Visitor Visa required. Restricted to non-work activities like conferences and site visits.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_CN_BIZ", 
    name: "Business Visa (M-Visa)", 
    category: "policy", 
    jurisdiction: { country_code: "CN", country_name: "China", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "National Immigration Administration China", 
      source_url: "https://en.nia.gov.cn/",
      evidence_reviewed: true 
    },
    consequences: { implication: "M-Visa for commercial activities. Specific visa-free transit rules (24/72/144h) for major hubs.", affected_operations: ["visa"], severity: "high" } 
  },
  { 
    id: "CORP_FR_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "FR", country_name: "France", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "France-Visas Official Portal", 
      source_url: "https://france-visas.gouv.fr/en/",
      evidence_reviewed: true 
    },
    consequences: { implication: "Schengen business stay rules apply. EES/ETIAS requirements upcoming for non-visa nationals.", affected_operations: ["visa"], severity: "medium" } 
  },
  { 
    id: "CORP_DK_BIZ", 
    name: "Business Entry Policy", 
    category: "policy", 
    jurisdiction: { country_code: "DK", country_name: "Denmark", scope: "national" }, 
    purpose_relevance: ["business"], 
    temporal_kind: "standing", 
    state: "confirmed", 
    confidence: "high", 
    evidence: { 
      source_name: "Danish Immigration Service — Short-stay", 
      source_url: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Short-stay-visa",
      evidence_reviewed: true 
    },
    consequences: { implication: "Schengen visa or visa-waiver rules apply for short-term business stays.", affected_operations: ["visa"], severity: "medium" } 
  }
];
