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
import { CONSULAR_INTELLIGENCE } from './consular';

export const DATA_REGISTRY = {
  HOLIDAYS: HOLIDAY_RULES,
  STUDY_INSTITUTIONAL_TIMING,
  CORPORATE_TRAVEL_INTELLIGENCE_DATA,
  REGIONAL_INTELLIGENCE: REGIONAL_SIGNALS,
  STUDENT_INTEL_EXTRA: STUDENT_POLICIES,
  CONSULAR_INTELLIGENCE,
  BANKING_INTELLIGENCE_DATA: [
    { 
      id: "BANK_US_FED", 
      name: "Federal Reserve (Fed)",
      country: "US", 
      topic: "Payment System Availability", 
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
      topic: "Euro Settlement", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "European Central Bank (ECB)", 
        source_url: "https://www.ecb.europa.eu/press/calendars/target2/html/index.en.html",
        evidence_reviewed: true
      },
      summary: "TARGET2 settlement systems follow the ECB holiday calendar, impacting Euro zone payments across all participating central banks." 
    },
    { 
      id: "BANK_IN_RBI", 
      name: "Reserve Bank of India (RBI)",
      country: "IN", 
      topic: "Banking & Settlement", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "RBI Holiday Matrix", 
        source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx",
        evidence_reviewed: true
      },
      summary: "State-specific RBI holiday lists govern physical branch availability and local payment system cycles (RTGS/NEFT)." 
    },
    { 
      id: "BANK_SG_MAS", 
      name: "Monetary Authority of Singapore (MAS)",
      country: "SG", 
      topic: "MEPS+ Settlement", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "MAS Statistics & Calendars", 
        source_url: "https://www.mas.gov.sg/statistics/monetary-and-financial-statistics/payment-systems",
        evidence_reviewed: true
      },
      summary: "MAS electronic payment systems follow the primary Singapore public holiday schedule for national settlement." 
    }
  ],
  CORPORATE_MARKET_DEPTH_ADDITIONS: [
    { 
      id: "MARKET_JP_JPX", 
      name: "Japan Exchange Group (JPX)",
      country: "JP", 
      topic: "TSE / OSE Trading", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "Japan Exchange Group (JPX)", 
        source_url: "https://www.jpx.co.jp/english/corporate/about-jpx/calendar/",
        evidence_reviewed: true
      },
      summary: "Trading sessions for TSE and OSE follow the official JPX operational calendar. Separate from general Japanese bank holidays." 
    },
    { 
      id: "MARKET_SG_SGX", 
      name: "Singapore Exchange (SGX)",
      country: "SG", 
      topic: "Securities Trading", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "SGX Trading Calendar", 
        source_url: "https://www.sgx.com/trading-hours-and-calendars",
        evidence_reviewed: true
      },
      summary: "SGX trading and clearing sessions follow specific exchange-declared rules; check for modified sessions on holiday eves." 
    },
    { 
      id: "MARKET_HK_HKEX", 
      name: "Hong Kong Exchange (HKEX)",
      country: "HK", 
      topic: "Trading & Clearing", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "HKEX Holiday Schedule", 
        source_url: "https://www.hkex.com.hk/Services/Trading/Derivatives/Overview/Trading-Calendar-and-Holiday-Schedule",
        evidence_reviewed: true
      },
      summary: "HKEX follows the Hong Kong public holiday calendar with specific rules for half-day trading on Lunar New Year and Christmas eves." 
    },
    { 
      id: "MARKET_GB_LSE", 
      name: "London Stock Exchange (LSE)",
      country: "GB", 
      topic: "Equity Trading", 
      purpose_relevance: ["business"],
      confidence: "high",
      evidence: { 
        source_name: "LSE Group Calendars", 
        source_url: "https://www.lseg.com/en/london-stock-exchange/trading-hours-and-holidays",
        evidence_reviewed: true
      },
      summary: "LSE trading sessions generally align with UK Bank Holidays. Modified session hours often apply on Dec 24 and Dec 31." 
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
