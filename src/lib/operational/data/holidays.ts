/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7 pilot jurisdictions.
 * Narrative Audit: Applied human-first advisories.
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
        traveler: "A total national holiday. Expect grand military and cultural parades in state capitals and full closure of all government offices and banks.",
        study: "All schools and universities closed. Admissions and administrative services are offline.",
        corporate: "Compulsory national shutdown. Logistics and financial markets are closed today."
      }
    },
    { 
      ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      canonical_event_id: "IN_INDEPENDENCE_DAY",
      advice: {
        traveler: "A momentous national holiday. Flag hoisting events occur nationwide. Expect total closure of banks and government offices.",
        study: "Institutions closed. Expect ceremonial events on campus if residing in university accommodation.",
        corporate: "Mandatory commercial shutdown. International transactions will face 24-hour latency today."
      }
    },
    { 
      ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), 
      canonical_event_id: "IN_GANDHI_JAYANTI",
      advice: {
        traveler: "National day of remembrance. Complete closure of government offices, banks, and major retail hubs.",
        study: "Campus services and administration offline.",
        corporate: "Total national holiday. No market or banking operations; plan payments for tomorrow."
      }
    },
    { 
      ...dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_JANMASHTAMI",
      advice: {
        traveler: "High density human pyramids (Dahi Handi) transform Mumbai's narrowest lanes. Expect localized traffic diversions; add 45-min buffer for airport transfers.",
        study: "Regional university offices across Maharashtra and North India are closed.",
        corporate: "Regional banking in Mumbai suspended; expect transaction latency in the Western corridor."
      }
    },
    { 
      ...dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_GANESH_CHATURTHI",
      advice: {
        traveler: "Streets will be filled with music and colorful processions welcoming Lord Ganesha. While many offices are open, transport in Mumbai and Pune will be heavily impacted.",
        study: "Reduced activity on campus; expect some regional administrative closures in Maharashtra.",
        corporate: "Staff availability varies by region. Expect significant operational slow-down in Western India."
      }
    },
    { 
      ...dated({ 2026: "2026-11-06" }, "Dhanteras (Dhantrayodashi)", "holiday", "confirmed", "medium", { source_name: "Cultural Reference Index 2026", source_url: "https://www.utsavs.com/festivals/diwali" }, "none", "observance"), 
      canonical_event_id: "IN_DIWALI_DHANTERAS",
      advice: {
        traveler: "A major shopping day for gold and utensils. While not a public holiday, city markets and transport hubs will be extremely crowded. Tip: Use metro rail where available.",
        study: "Normal academic operations; avoid the main market areas for errands today.",
        corporate: "Normal working day, but expect heavy local traffic impacting employee commute and on-site meetings."
      }
    },
    { 
      ...dated({ 2026: "2026-11-08" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), 
      canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
      advice: {
        traveler: "The world's largest festival of lights. This is a total national holiday with compulsory commercial shutdowns. Banks, markets, and offices are offline.",
        study: "All universities closed for the festive break. Administration is offline for 3-5 days.",
        corporate: "Maximum operational impact. Full national shutdown of all financial markets and logistics hubs. No banking transactions today."
      }
    },
    { 
      ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "medium", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA",
      advice: {
        traveler: "A day of community prayer and offerings. While government offices are restricted, many private businesses remain closed following the primary Diwali day.",
        study: "Institutional break continues in most regions; administration is offline.",
        corporate: "Optional holiday for staff. Expect low staffing levels and reduced market activity today."
      }
    },
    { 
      ...dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "medium", CAG_IN, "none", "restricted", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), 
      canonical_event_id: "IN_DIWALI_BHAI_DOOJ",
      advice: {
        traveler: "Celebrating the bond between siblings. Local travel demand remains high as families visit each other. Expect some restricted government services and busy railways.",
        study: "Normal operations resuming in some regions; campus support might be limited.",
        corporate: "Optional holiday. Normal business activity begins to resume, but expect slower response times until the following Monday."
      }
    },
    { 
      ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "RBI Holiday Matrix 2026", source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx" }, "none", "restricted"), 
      canonical_event_id: "IN_NEW_YEARS_DAY",
      advice: {
        traveler: "Global celebration. While not a compulsory national closure in India, many banks and some offices observe it as a holiday.",
        study: "Most schools and universities are on scheduled winter break.",
        corporate: "Bank holiday in many Indian states. Expect transaction delays for cross-border settlements."
      }
    },
  ],
  US: [
    {
        ...fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal", "compulsory"),
        advice: {
            traveler: "A federal holiday across the US. Expect government offices, banks, and post offices to be closed. Major tourist sites remain open.",
            study: "Universities are on winter break; admissions offices are offline.",
            corporate: "Full market and banking closure. No domestic ACH or Wire settlements."
        }
    },
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US, "none", "compulsory"),
    { ...fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal", "compulsory"), canonical_event_id: "US_VETERANS_DAY" },
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US, "none", "compulsory", [], undefined, {
      traveler: "A major US harvest holiday. Expect full closure of government offices, banks, and most businesses. Tip: Airports will be at maximum capacity; allow 3 hours for check-in.",
      study: "Extended academic break. Campus administration and services will be unavailable for 4 days.",
      corporate: "Full commercial shutdown. Expect 48-hour latency in all business communications and settlements."
    }),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal", "compulsory"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG, "none", "compulsory"),
    {
      ...dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
      advice: {
        traveler: "Major festive period. Expect total closure of most retail, banks, and government offices for 2 days. Tip: Many restaurants will be closed or have holiday surcharges.",
        study: "Campus administration offline. Student services on holiday mode.",
        corporate: "Full market and banking shutdown. Logistics chains effectively paused in the region."
      }
    },
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-03-20" }, "Hari Raya Puasa", "public", "estimated", "medium", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "estimated", "medium", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    {
      ...fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
      advice: {
        traveler: "A proud celebration of statehood. Massive public parades around the Padang. Tip: Public transport will be diverted around the city center; use the MRT.",
        study: "Public holiday; university facilities closed.",
        corporate: "Financial markets and banking services suspended for the day."
      }
    },
    { ...dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"), canonical_event_id: "SG_DEEPAVALI" },
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG, "none", "compulsory"),
  ],
  DE: [
    {
      ...fixed(10,3,"German Unity Day","public", "medium", { source_name: "BMI Germany" }, "none", "compulsory"),
      advice: {
        traveler: "National day of celebration. Expect government offices and banks to be closed nationwide. Retail availability varies by state.",
        study: "University administration and campus services are offline.",
        corporate: "German financial markets (Xetra) and bank clearing are suspended today."
      }
    },
    fixed(12,25,"Christmas Day","public"),
  ],
  FR: [
    {
      ...fixed(7,14,"Bastille Day","public", "medium", { source_name: "Service-Public France" }, "none", "compulsory"),
      advice: {
        traveler: "The French National Day. Spectacular military parades and fireworks, especially in Paris. Tip: Widespread closures of public offices and museums.",
        study: "University administration closed.",
        corporate: "French banking and financial markets offline."
      }
    },
    fixed(12,25,"Noël","public"),
  ]
};
