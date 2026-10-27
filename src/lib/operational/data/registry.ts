/**
 * @fileOverview Authoritative Data Registry.
 * Enforces evidence-based inclusion.
 */
import { HOLIDAY_RULES } from './holidays';
import { STUDENT_POLICIES } from './students';
import { BUSINESS_POLICIES } from './business';
import { REGIONAL_SIGNALS } from './regional';
import { STUDY_INSTITUTIONAL_TIMING } from './study';
import { CORPORATE_TRAVEL_INTELLIGENCE_DATA } from './corporate-travel';

export const DATA_REGISTRY = {
  HOLIDAYS: HOLIDAY_RULES,
  STUDY_INSTITUTIONAL_TIMING,
  CORPORATE_TRAVEL_INTELLIGENCE_DATA,
  REGIONAL_INTELLIGENCE: REGIONAL_SIGNALS,
  STUDENT_INTEL_EXTRA: STUDENT_POLICIES,
  BANKING_INTELLIGENCE_DATA: [
    { 
      id: "BANK_US_FED", 
      name: "Federal Reserve",
      country: "US", 
      topic: "Federal Reserve", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "Federal Reserve Financial Services", 
        source_url: "https://www.frbservices.org/about/holiday-schedules",
        evidence_reviewed: true
      },
      summary: "Fedwire and ACH payment systems follow the Federal Reserve holiday schedule. This determines dollar settlement availability." 
    },
    { 
      id: "BANK_EU_ECB", 
      name: "ECB / TARGET",
      country: "EU", 
      topic: "ECB / TARGET", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "European Central Bank (ECB)", 
        source_url: "https://www.ecb.europa.eu/press/calendars/target2/html/index.en.html",
        evidence_reviewed: true
      },
      summary: "TARGET2 settlement systems follow the ECB holiday calendar, impacting Euro zone payments across all participating central banks." 
    }
  ],
  CORPORATE_MARKET_DEPTH_ADDITIONS: [
    { 
      id: "MARKET_JP_JPX", 
      name: "JPX",
      country: "JP", 
      topic: "JPX", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "Japan Exchange Group (JPX)", 
        source_url: "https://www.jpx.co.jp/english/corporate/about-jpx/calendar/",
        evidence_reviewed: true
      },
      summary: "Trading sessions for TSE and OSE follow the official JPX operational calendar. Separate from general Japanese bank holidays." 
    }
  ],
  CUSTOMS_INTELLIGENCE_DATA: [
    { 
      id: "CUST_SG_CUSTOMS", 
      name: "Singapore Customs Permits",
      country: "SG", 
      topic: "Customs Operations", 
      purpose_relevance: ["logistics"],
      confidence: "high",
      evidence: { 
        source_name: "Singapore Customs", 
        source_url: "https://www.customs.gov.sg/doing-business/import-operations/import-procedures/obtain-a-customs-import-permit/",
        evidence_reviewed: true
      },
      summary: "Import and export activities require permits processed via the TradeNet system. Official business hours apply for administrative approvals." 
    }
  ],
  STUDENT_RISK_DATA: [
    { 
      id: "RISK_US_SCREEN", 
      name: "Consular Vetting",
      country: "US", 
      topic: "Screening", 
      purpose_relevance: ["study"],
      confidence: "high",
      evidence: { 
        source_name: "U.S. Department of State — Visas", 
        source_url: "https://travel.state.gov/content/travel/en/News/visas-news.html",
        evidence_reviewed: true
      },
      summary: "F-1/M-1/J-1 student visa applicants are subject to current screening and vetting protocols which can impact processing times." 
    }
  ],
  OPERATIONAL_GLOBAL_EXPANSION: [
    { 
      id: "GLOB_MX_SAT", 
      name: "Mexico SAT Office Rules",
      country: "MX", 
      topic: "SAT", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "SAT Mexico (Servicio de Administración Tributaria)", 
        source_url: "https://wwwmat.sat.gob.mx/empresas/calendario",
        evidence_reviewed: true
      },
      summary: "SAT administrative offices follow the official fiscal calendar for non-working days in Mexico." 
    }
  ],
  CORPORATE_INTELLIGENCE: BUSINESS_POLICIES
};
