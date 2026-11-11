/**
 * @fileOverview Authoritative Business Policy Records.
 * Restored Eurozone/Nordic rules from legacy chunks.
 * Updated with 2027 Market Session and Fiscal Logic.
 */
import { DateIntelligenceRecord } from '../types';

export const BUSINESS_POLICIES: Partial<DateIntelligenceRecord>[] = [
  {
    id: "BIZ_GLOBAL_FY_START_IN",
    name: "New Fiscal Year (India)",
    category: "policy",
    jurisdiction: { country_code: "IN", country_name: "India", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "fixed",
      month: 4,
      day: 1,
      name: "Fiscal Year Start",
      type: "policy",
      status: "confirmed",
      purpose_relevance: ["business"]
    },
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "Income Tax Dept, Govt of India", last_checked: "2026-10-28" },
    consequences: { 
      implication: "Beginning of the Indian financial year. High accounting and audit load.", 
      advice: {
        traveler: "Normal travel conditions.",
        study: "Bank branches may prioritize corporate book-closing activities.",
        corporate: "New Indian fiscal year begins. Expect heavy administrative activity across banking and finance sectors; potential for settlement backlog."
      },
      affected_operations: ["banking", "admin"], 
      severity: "medium" 
    }
  },
  {
    id: "BIZ_GLOBAL_FY_START_UK",
    name: "New Fiscal Year (UK)",
    category: "policy",
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "fixed",
      month: 4,
      day: 6,
      name: "Fiscal Year Start",
      type: "policy",
      status: "confirmed",
      purpose_relevance: ["business"]
    },
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "HMRC UK", last_checked: "2026-10-28" },
    consequences: { 
      implication: "Beginning of the UK tax year.", 
      advice: {
        traveler: "Normal travel conditions.",
        study: "No impact.",
        corporate: "UK tax year begins. Significant for payroll and tax-sensitive cross-border planning."
      },
      affected_operations: ["admin"], 
      severity: "low" 
    }
  },
  {
    id: "BIZ_HK_MARKET_HALF_27",
    name: "Lunar New Year Eve (Half Day)",
    category: "market",
    jurisdiction: { country_code: "HK", country_name: "Hong Kong", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "LNY Eve (Half Day)",
      type: "market",
      status: "confirmed",
      purpose_relevance: ["business"],
      dates: { 2027: "2027-02-05" }
    },
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "HKEX Trading Calendar", source_url: "https://www.hkex.com.hk/", last_checked: "2026-10-28", evidence_reviewed: true },
    consequences: { 
      implication: "HKEX Afternoon trading session suspended.", 
      advice: {
        traveler: "High urban density in Hong Kong; allow extra transfer time.",
        study: "University offices may close early for festive reunions.",
        corporate: "Hong Kong markets on half-day schedule. Settlement instructions must be finalized before 12:00 PM local time."
      },
      affected_operations: ["trading", "banking"], 
      severity: "high" 
    }
  },
  {
    id: "BIZ_US_BANKING_VETS_27",
    name: "Veterans Day (Banking Pause)",
    category: "banking",
    jurisdiction: { country_code: "US", country_name: "United States", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "recurring",
    rule_definition: {
       kind: "fixed",
       month: 11,
       day: 11,
       name: "Veterans Day",
       type: "banking",
       status: "confirmed",
       purpose_relevance: ["business"]
    },
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "Federal Reserve Financial Services", source_url: "https://www.frbservices.org/about/holiday-schedules", last_checked: "2026-10-28", evidence_reviewed: true },
    consequences: {
       implication: "Banking: CLOSED (No Fedwire/ACH settlement). Markets: OPEN (Normal trading).",
       advice: {
          traveler: "No impact on general travel.",
          study: "Admissions and financial aid offices at most public universities closed.",
          corporate: "U.S. Federal Reserve settlement systems (Fedwire/ACH) are offline. While stock markets are open, cross-border payments will experience a 24-hour settlement lag."
       },
       affected_operations: ["banking"],
       severity: "high"
    }
  },
  {
    id: "BIZ_FR_CALENDAR",
    name: "Business-day calendar",
    category: "policy",
    jurisdiction: { country_code: "FR", country_name: "France", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "Service-Public", source_url: "https://www.service-public.fr/particuliers/vosdroits/F2405", last_checked: "2026-09-08" },
    consequences: { 
      implication: "France working-day rules govern office and staffing availability.", 
      advice: {
        traveler: "Normal travel conditions.",
        study: "Standard administrative availability.",
        corporate: "Doing business in France? Check the national statutory list for holiday closures, as these will affect office and staffing availability."
      },
      affected_operations: ["admin"], 
      severity: "low" 
    }
  },
  {
    id: "BIZ_DE_CALENDAR",
    name: "Business-day calendar",
    category: "policy",
    jurisdiction: { country_code: "DE", country_name: "Germany", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "BMI Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html", last_checked: "2026-09-08" },
    consequences: { 
      implication: "Germany public/working-day rules are the baseline for staffing.", 
      advice: {
        traveler: "Normal travel conditions.",
        study: "Standard administrative availability.",
        corporate: "Working on a schedule in Germany? Be sure to check the national and state holiday lists, as these are the baseline for local office staffing."
      },
      affected_operations: ["admin"], 
      severity: "low" 
    }
  },
  {
    id: "BIZ_US_CALENDAR",
    name: "Business-day calendar",
    category: "policy",
    jurisdiction: { country_code: "US", country_name: "United States", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "OPM USA", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/", last_checked: "2026-09-08" },
    consequences: { 
      implication: "U.S. Federal working-day rules are the baseline for corporate scheduling.", 
      advice: {
        traveler: "Normal travel conditions.",
        study: "Standard administrative availability.",
        corporate: "Scheduling meetings in the U.S.? Confirm the federal holiday status, as these dates serve as the baseline for corporate and administrative availability."
      },
      affected_operations: ["admin"], 
      severity: "low" 
    }
  },
  {
    id: "BIZ_IN_BANKS",
    name: "Bank closure policy",
    category: "banking",
    jurisdiction: { country_code: "IN", country_name: "India", scope: "national" },
    purpose_relevance: ["business"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: { source_name: "Reserve Bank of India (RBI)", source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx", last_checked: "2026-09-08" },
    consequences: { 
      implication: "State-specific RBI holiday lists govern banking availability for RTGS/NEFT.", 
      advice: {
        traveler: "ATM services normally remain available during bank holidays.",
        study: "Banking services for tuition payments may be affected by regional branch closures.",
        corporate: "Need to arrange a local transfer in India? Check the state-specific RBI holiday list, as physical branch operations and settlement cycles vary by region."
      },
      affected_operations: ["banking"], 
      severity: "medium" 
    }
  }
];
