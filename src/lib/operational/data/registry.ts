/**
 * @fileOverview Authoritative Data Registry.
 * Enforces provenance for stub datasets.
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
      evidence: { source_name: "Federal Reserve", source_url: "https://www.frbservices.org/about/holiday-schedules" },
      summary: "Payment systems follow Fed schedule." 
    },
    { 
      id: "BANK_EU_ECB", 
      name: "ECB / TARGET",
      country: "EU", 
      topic: "ECB / TARGET", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { source_name: "European Central Bank", source_url: "https://www.ecb.europa.eu/press/calendars/target2/html/index.en.html" },
      summary: "TARGET2 follows ECB calendar." 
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
      evidence: { source_name: "Japan Exchange Group", source_url: "https://www.jpx.co.jp/english/corporate/about-jpx/calendar/" },
      summary: "Trading hours follow JPX calendar." 
    },
    { 
      id: "MARKET_DE_XETRA", 
      name: "Xetra",
      country: "DE", 
      topic: "Xetra", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { source_name: "Deutsche Boerse", source_url: "https://www.xetra.com/xetra-en/trading/trading-calendar" },
      summary: "Xetra sessions follow official calendar." 
    }
  ],
  CUSTOMS_INTELLIGENCE_DATA: [
    { 
      id: "CUST_SG_CUSTOMS", 
      name: "Customs Operations",
      country: "SG", 
      topic: "Customs Operations", 
      purpose_relevance: ["logistics"],
      confidence: "unsourced",
      is_template_placeholder: true,
      evidence: { source_name: null, source_url: "https://www.customs.gov.sg/" },
      summary: "Declaration services 24/7." 
    }
  ],
  STUDENT_RISK_DATA: [
    { 
      id: "RISK_US_SCREEN", 
      name: "Screening",
      country: "US", 
      topic: "Screening", 
      purpose_relevance: ["study"],
      confidence: "high",
      evidence: { source_name: "U.S. Department of State", source_url: "https://travel.state.gov/content/travel/en/us-visas.html" },
      summary: "F-1/M-1/J-1 applicants subject to vetting." 
    }
  ],
  OPERATIONAL_GLOBAL_EXPANSION: [
    { 
      id: "GLOB_MX_SAT", 
      name: "SAT",
      country: "MX", 
      topic: "SAT", 
      purpose_relevance: ["business"],
      confidence: "unsourced",
      is_template_placeholder: true,
      evidence: { source_name: null, source_url: "https://www.sat.gob.mx/" },
      summary: "Tax office closures follow federal calendar." 
    }
  ],
  CORPORATE_INTELLIGENCE: BUSINESS_POLICIES
};
