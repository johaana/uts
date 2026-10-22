/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Verified rules for a small set of jurisdictions; all other countries carry tagged template placeholders that are never served publicly.
 */
import { HolidayRule, SourceEvidence, ConfidenceTier, UserPurpose, ObservedStrategy } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

// Backward-compatible helpers for legacy data chunks
function fixed(month: number, day: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "fixed", 
    month, 
    day, 
    name, 
    aliases: aliases || [],
    type: type || "public", 
    purpose_relevance: ALL_PURPOSES, 
    status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none"
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "nth", 
    month, 
    dow, 
    n, 
    name, 
    aliases: aliases || [],
    type: type || "public", 
    purpose_relevance: ALL_PURPOSES, 
    status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none"
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "dated", 
    dates, 
    name, 
    aliases: aliases || [],
    type: type || "public", 
    status: status || "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : (typeof status === 'string' && !['confirmed', 'estimated'].includes(status) ? status : "unsourced"), 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null,
    observed_strategy: strategy || "none"
  };
}

export const HOLIDAY_RULES: Record<string, any[]> = {
  IN: [
    fixed(1, 26, "Republic Day", "public", "high", 
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025), “Holidays to be Observed in Central Government Offices During the Year 2026,” Annexure-I", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    fixed(8, 15, "Independence Day", "public", "high", 
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025), Annexure-I — one of India's three National Holidays, compulsory for every establishment, public or private", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    fixed(10, 2, "Gandhi Jayanti", "public", "high", 
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025), Annexure-I", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", 
      { source_name: "Comptroller and Auditor General of India, 2026 List of Public Holidays (Annexure-I)", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }
    ),
    dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", 
      { source_name: "Comptroller and Auditor General of India, 2026 List of Public Holidays (Annexure-I)", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }
    ),
    dated({ 2026: "2026-10-20" }, "Dussehra", "religious", "confirmed", "high", 
      { source_name: "Comptroller and Auditor General of India, 2026 List of Public Holidays (Annexure-I) — Dussehra (Vijayadashmi), 20 Oct 2026", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }
    ),
    dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali", "public", "confirmed", "high", {
      source_name: "DoPT OM F.No.12/2/2023-JCA, Annexure-I (Delhi/New Delhi date), copy of DoPT OM",
      source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf"
    }, "none", ["Lakshmi Pujan", "Deepavali", "Diwali Amavasya"]),
    dated({ 2026: "2026-11-11" }, "Bhai Dooj", "religious", "confirmed", "high", {
       source_name: "Comptroller and Auditor General of India, 2026 List of Restricted Holidays (Annexure-II)",
       source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf"
    }, "none", ["Bhaubeej", "Bhai Bij"]),
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "DoPT OM F.No.12/2/2023-JCA, copy of DoPT OM", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }),
    fixed(5, 1, "Labour Day", "public", "high", { source_name: "DoPT OM F.No.12/2/2023-JCA, copy of DoPT OM", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }),
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "DoPT OM F.No.12/2/2023-JCA, copy of DoPT OM", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" })
  ],
  JP: [
    fixed(1, 1, "New Year's Day", "public", "high", {source_name: "Cabinet Office, Government of Japan — 2026 National Holidays", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(2, 11, "National Foundation Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(2, 23, "Emperor's Birthday", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(4, 29, "Showa Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(5, 3, "Constitution Memorial Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(5, 4, "Greenery Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(5, 5, "Children's Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(11, 3, "Culture Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}),
    fixed(11, 23, "Labor Thanksgiving Day", "public", "high", {source_name: "Cabinet Office, Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"}, "if_sunday_then_monday")
  ],
  DE: [
    fixed(10, 3, "German Unity Day", "public", "high", { source_name: "BMI Germany", source_url: "https://www.bmi.bund.de/SharedDocs/downloads/EN/themen/constitution/national-holidays.pdf" }),
    fixed(1, 1, "New Year's Day", "public", "medium", { source_name: "Government of Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html" }),
    fixed(5, 1, "Labour Day", "public", "medium", { source_name: "Government of Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html" }),
    fixed(12, 25, "Christmas Day", "public", "medium", { source_name: "Government of Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html" })
  ],
  US: [
    {
      ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Minimal impact on general commerce.", study: "University administrative offices usually closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    },
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    {
      ...fixed(6, 19, "Juneteenth National Independence Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Minimal impact.", study: "Most universities closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    },
    {
      ...fixed(7, 4, "Independence Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Significant travel day; localized parades and events.", study: "All campuses closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    },
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    {
      ...fixed(11, 11, "Veterans Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Parades in major cities.", study: "Most schools closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    },
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }),
    {
      ...fixed(12, 25, "Christmas Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Total commercial shutdown in many areas.", study: "Winter break; all campuses closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    }
  ],
  GB: [
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "UK Govt Bank Holidays", source_url: "https://www.gov.uk/bank-holidays" }),
    fixed(12, 26, "Boxing Day", "public", "high", { source_name: "UK Govt Bank Holidays", source_url: "https://www.gov.uk/bank-holidays" }),
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "UK Govt Bank Holidays", source_url: "https://www.gov.uk/bank-holidays" })
  ],
  AU: [
    dated({ 2026: "2026-04-25" }, "Anzac Day", "public", "confirmed", "high", { source_name: "Fair Work AU Public Holidays", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays" }),
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "Fair Work AU Public Holidays", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays" }),
    fixed(1, 26, "Australia Day", "public", "high", { source_name: "Fair Work AU Public Holidays", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays" }),
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "Fair Work AU Public Holidays", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays" })
  ],
  CA: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-05-18" }, "Victoria Day", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    fixed(7, 1, "Canada Day", "public", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-09-07" }, "Labour Day", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-09-30" }, "National Day for Truth and Reconciliation", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-10-12" }, "Thanksgiving Day", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-11-11" }, "Remembrance Day", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" }),
    dated({ 2026: "2026-12-28" }, "Boxing Day (observed)", "public", "confirmed", "high", { source_name: "Canada Revenue Agency Public Holidays 2026", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" })
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }),
    dated({ 2026: "2026-02-17" }, "Chinese New Year", "public", "confirmed", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }, "none", ["Lunar New Year"]),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Second Day)", "public", "confirmed", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }),
    dated({ 2026: "2026-03-20" }, "Hari Raya Puasa", "public", "estimated", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/newsroom/press-releases/2025/0616-public-holidays-for-2026" }),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }),
    fixed(5, 1, "Labour Day", "public", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "estimated", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/newsroom/press-releases/2025/0616-public-holidays-for-2026" }),
    {
      ...dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }, "if_sunday_then_monday"),
      advice: { traveler: "Normal transport services.", study: "Campus services restricted.", corporate: "Public holiday; 'In Lieu' Monday follows for employees whose rest day falls on Sunday." }
    },
    {
      ...fixed(8, 9, "National Day", "public", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }, "if_sunday_then_monday"),
      advice: { traveler: "Massive public celebrations around Marina Bay.", study: "Campus holidays.", corporate: "National public holiday; 'In Lieu' Monday follows for Sunday rest-day employees." }
    },
    {
      ...dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" }, "if_sunday_then_monday"),
      advice: { traveler: "High density activity in Little India.", study: "Campus holidays.", corporate: "Public holiday; 'In Lieu' Monday follows for Sunday rest-day employees." }
    },
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "MOM Singapore Public Holidays 2026", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" })
  ]
};

const ALL_COUNTRY_CODES = [
  "AF", "AL", "DZ", "AD", "AO", "AG", "AR", "AM", "AU", "AT", "AZ", "BS", "BH", "BD", "BB", "BY", "BE", "BZ", "BJ", "BT", "BO", "BA", "BW", "BR", "BN", "BG", "BF", "BI", "CV", "KH", "CM", "CA", "CF", "TD", "CL", "CN", "CO", "KM", "CG", "CD", "CR", "CI", "HR", "CU", "CY", "CZ", "DK", "DJ", "DM", "DO", "EC", "EG", "SV", "GQ", "ER", "EE", "ET", "FJ", "FI", "GA", "GM", "GE", "GH", "GR", "GD", "GT", "GN", "GW", "GY", "HT", "HN", "HK", "HU", "IS", "ID", "IR", "IQ", "IE", "IL", "IT", "JM", "JO", "KZ", "KE", "KI", "KP", "KR", "KW", "KG", "LA", "LV", "LB", "LT", "LU", "MY", "MT", "MX", "MN", "MA", "MU", "MM", "NA", "NP", "NL", "NZ", "NG", "NO", "OM", "PK", "PA", "PE", "PH", "PL", "PT", "QA", "RO", "RU", "RW", "SA", "SN", "RS", "SC", "SK", "SI", "ZA", "ES", "LK", "SE", "CH", "TW", "TZ", "TH", "TN", "TR", "UA", "AE", "GB", "US", "UY", "VE", "VN", "ZM", "ZW"
];

const placeholder = <T extends object>(r: T) => ({ ...r, is_template_placeholder: true });

ALL_COUNTRY_CODES.forEach(cc => {
  if (!HOLIDAY_RULES[cc]) {
    HOLIDAY_RULES[cc] = [];
  }
  const names = HOLIDAY_RULES[cc].map(r => r.name);
  if (!names.includes("New Year's Day"))
    HOLIDAY_RULES[cc].push(placeholder(fixed(1, 1, "New Year's Day", "public", "unsourced")));
  if (!names.includes("Labour Day") && !names.includes("Labor Day"))
    HOLIDAY_RULES[cc].push(placeholder(fixed(5, 1, "Labour Day", "public", "unsourced")));
  if (!names.includes("Christmas Day"))
    HOLIDAY_RULES[cc].push(placeholder(fixed(12, 25, "Christmas Day", "public", "unsourced")));
});
