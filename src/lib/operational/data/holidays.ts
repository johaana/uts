/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7 pilot jurisdictions.
 * Enforces strict typing for ConfidenceTier and region.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "unverified",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v2026.10.3", verified_at: "2026-10-27" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "unverified",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v2026.10.3", verified_at: "2026-10-27" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: (typeof status === 'string' && ['confirmed', 'estimated'].includes(status) ? status : "confirmed") as any, 
    holiday_status: hStatus || "unverified",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v2026.10.3", verified_at: "2026-10-27" }
  };
}

const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" };
const DOPT_IN = { source_name: "Dept of Personnel & Training (DoPT), Govt of India", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" };
const CAG_IN = { source_name: "Comptroller and Auditor General of India", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { 
      ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      canonical_event_id: "IN_REPUBLIC_DAY",
      advice: {
        traveler: "A total national holiday. Expect grand parades in state capitals and full closure of all government offices and banks.",
        study: "All schools and universities closed. Admissions and administrative services are offline.",
        corporate: "Compulsory national shutdown. Logistics and financial markets are closed."
      }
    },
    { 
      ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      canonical_event_id: "IN_INDEPENDENCE_DAY",
      advice: {
        traveler: "Momentous national holiday. Flag hoisting events occur nationwide. Expect total closure of banks and offices.",
        study: "Institutions closed. Expect ceremonial events on campus if residing in university accommodation.",
        corporate: "Mandatory commercial shutdown. International transactions will face 24-hour latency."
      }
    },
    { 
      ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), 
      canonical_event_id: "IN_GANDHI_JAYANTI",
      advice: {
        traveler: "National day of remembrance. Complete closure of government offices, banks, and major retail hubs.",
        study: "Campus services and administration offline.",
        corporate: "Total national holiday. No market or banking operations."
      }
    },
    { 
      ...dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_JANMASHTAMI",
      advice: {
        traveler: "A day of massive urban movement. Expect 9-tier human pyramids (Dahi Handi) in Mumbai. Tip: Localized traffic diversions are widespread; allow extra time for airport transfers.",
        study: "Institutional attendance may be low; some regional schools may be closed.",
        corporate: "Optional holiday for staff. Expect reduced operational capacity in Western India."
      }
    },
    { 
      ...dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_GANESH_CHATURTHI",
      advice: {
        traveler: "Streets will be filled with music and processions welcoming Lord Ganesha. While offices may be open, transport in Mumbai and Pune will be heavily impacted.",
        study: "Reduced activity on campus; expect some regional administrative closures.",
        corporate: "Staff availability varies. Significant operational impact in Maharashtra and Goa."
      }
    },
    { 
      ...dated({ 2026: "2026-11-06" }, "Dhanteras (Dhantrayodashi)", "holiday", "confirmed", "medium", { source_name: "Cultural Calendar 2026", source_url: "" }, "none", "observance"), 
      canonical_event_id: "IN_DIWALI_DHANTERAS",
      advice: {
        traveler: "A major shopping day for gold and metalware. While not a public holiday, city centers and markets will be extremely crowded. Tip: Avoid driving into main market areas after 4 PM.",
        study: "Normal academic operations.",
        corporate: "Normal working day, but expect heavy local traffic impacting employee commute times."
      }
    },
    { 
      ...dated({ 2026: "2026-11-08" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), 
      canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
      advice: {
        traveler: "The world's largest festival of lights. This is a total national holiday with compulsory commercial shutdowns. Banks, markets, and offices are offline. Tip: Book transport well in advance.",
        study: "All universities closed for the festive break. Administration is offline.",
        corporate: "Maximum operational impact. Full national shutdown of all financial markets and logistics hubs."
      }
    },
    { 
      ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "medium", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA",
      advice: {
        traveler: "A day of community prayer and offerings. While government offices are restricted, many private businesses remain closed following the primary Diwali day.",
        study: "Institutional break continues in most regions.",
        corporate: "Optional holiday. Expect low staffing levels and reduced market activity."
      }
    },
    { 
      ...dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "medium", CAG_IN, "none", "restricted", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), 
      canonical_event_id: "IN_DIWALI_BHAI_DOOJ",
      advice: {
        traveler: "Celebrating the bond between siblings. Local travel demand remains high as families visit each other. Expect some restricted government services.",
        study: "Normal operations resuming in some regions; others remain on break.",
        corporate: "Optional holiday. Normal business activity begins to resume, but full capacity is unlikely until the following Monday."
      }
    },
    { 
      ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "RBI Holiday Matrix 2026", source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx" }, "none", "restricted"), 
      canonical_event_id: "IN_NEW_YEARS_DAY",
      advice: {
        traveler: "Global celebration. While not a compulsory national closure in India, many banks and some institutions observe it as a holiday.",
        study: "Most schools and universities are on winter break.",
        corporate: "Bank holiday in many states. Expect transaction delays for cross-border settlements."
      }
    },
  ],
  US: [
    fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US, "none", "compulsory"),
    { ...fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal", "compulsory"), canonical_event_id: "US_VETERANS_DAY" },
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal", "compulsory"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-03-20" }, "Hari Raya Puasa", "public", "estimated", "medium", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "estimated", "medium", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    { ...dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"), canonical_event_id: "SG_DEEPAVALI" },
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG, "none", "compulsory"),
  ]
};