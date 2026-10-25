/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7 pilot jurisdictions.
 */
import { HolidayRule, SourceEvidence, ConfidenceTier, UserPurpose, ObservedStrategy } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): any {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    region: region || null,
    version_info: { version: "v2026.10.2", verified_at: "2026-09-09" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): any {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    region: region || null,
    version_info: { version: "v2026.10.2", verified_at: "2026-09-09" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): any {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: status || "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : (typeof status === 'string' && !['confirmed', 'estimated'].includes(status) ? status : "unsourced"), 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    region: region || null,
    version_info: { version: "v2026.10.2", verified_at: "2026-09-09" }
  };
}

const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" };
const FWO_AU = { source_name: "Fair Work Ombudsman Australia", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays" };
const GOV_UK = { source_name: "GOV.UK Bank Holidays", source_url: "https://www.gov.uk/bank-holidays" };

export const HOLIDAY_RULES: Record<string, any[]> = {
  IN: [
    fixed(1, 26, "Republic Day", "public", "high", { source_name: "DoPT OM 2026" }),
    fixed(8, 15, "Independence Day", "public", "high", { source_name: "DoPT OM 2026" }),
    fixed(10, 2, "Gandhi Jayanti", "public", "high", { source_name: "DoPT OM 2026" }),
    dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", { source_name: "CAG 2026" }),
    dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", { source_name: "CAG 2026" }),
    dated({ 2026: "2026-11-08" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", { source_name: "Maharashtra Govt Gazette", source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" }, "none", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]),
    dated({ 2026: "2026-11-10" }, "Bali Pratipada (Diwali Padwa)", "holiday", "confirmed", "high", { source_name: "Maharashtra Govt Gazette" }, "none", ["Diwali Padwa", "Bali Pujan", "Padwa"]),
    dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "high", { source_name: "CAG 2026" }, "none", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]),
    fixed(1, 1, "New Year's Day", "public", "high"),
  ],
  US: [
    fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal"),
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US),
    fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal"),
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG),
    dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG),
    dated({ 2026: "2026-03-20" }, "Hari Raya Puasa", "public", "estimated", "high", MOM_SG),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "estimated", "high", MOM_SG),
    dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday"),
    dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday"),
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG),
  ],
  AU: [
    fixed(1, 1, "New Year's Day", "public", "high", FWO_AU, "if_weekend_then_monday"),
    fixed(1, 26, "Australia Day", "public", "high", FWO_AU, "if_weekend_then_monday"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", FWO_AU),
    dated({ 2026: "2026-04-06" }, "Easter Monday", "public", "confirmed", "high", FWO_AU),
    nthWeekday(3, 1, 2, "Labour Day", "public", "high", FWO_AU, [], "Victoria"),
    nthWeekday(3, 1, 1, "Labour Day", "public", "high", FWO_AU, [], "Western Australia"),
    nthWeekday(5, 1, 1, "Labour Day", "public", "high", FWO_AU, [], "Queensland"),
    nthWeekday(10, 1, 1, "Labour Day", "public", "high", FWO_AU, [], "NSW"),
  ],
  CA: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "CRA Canada" }),
    nthWeekday(2, 1, 3, "Family Day", "public", "high", { source_name: "CRA Canada" }, [], "Ontario"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high"),
    fixed(7, 1, "Canada Day", "public", "high", { source_name: "CRA Canada" }),
    nthWeekday(9, 1, 1, "Labour Day", "public", "high"),
    fixed(12, 25, "Christmas Day", "public", "high"),
  ],
  GB: [
    fixed(1, 1, "New Year's Day", "public", "high", GOV_UK, "if_weekend_then_monday"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", GOV_UK),
    dated({ 2026: "2026-04-06" }, "Easter Monday", "public", "confirmed", "high", GOV_UK),
    nthWeekday(5, 1, 1, "Early May Bank Holiday", "public", "high", GOV_UK),
    nthWeekday(8, 1, 1, "Summer Bank Holiday", "public", "high", GOV_UK, [], "Scotland"),
    nthWeekday(8, 1, -1, "Summer Bank Holiday", "public", "high", GOV_UK, [], "England and Wales"),
  ],
  DE: [
    fixed(1, 1, "Neujahr (New Year)", "public", "high"),
    dated({ 2026: "2026-04-03" }, "Karfreitag (Good Friday)", "public", "confirmed", "high"),
    dated({ 2026: "2026-04-06" }, "Ostermontag (Easter Monday)", "public", "confirmed", "high"),
    fixed(5, 1, "Tag der Arbeit (Labour Day)", "public", "high"),
    fixed(10, 3, "Tag der Deutschen Einheit", "public", "high"),
    fixed(12, 25, "1. Weihnachtstag", "public", "high"),
  ]
};

const ALL_COUNTRY_CODES = ["AF", "AL", "DZ", "AD", "AO", "AG", "AR", "AM", "AU", "AT", "AZ", "BS", "BH", "BD", "BB", "BY", "BE", "BZ", "BJ", "BT", "BO", "BA", "BW", "BR", "BN", "BG", "BF", "BI", "CV", "KH", "CM", "CA", "CF", "TD", "CL", "CN", "CO", "KM", "CG", "CD", "CR", "CI", "HR", "CU", "CY", "CZ", "DK", "DJ", "DM", "DO", "EC", "EG", "SV", "GQ", "ER", "EE", "ET", "FJ", "FI", "GA", "GM", "GE", "GH", "GR", "GD", "GT", "GN", "GW", "GY", "HT", "HN", "HK", "HU", "IS", "ID", "IR", "IQ", "IE", "IL", "IT", "JM", "JO", "KZ", "KE", "KI", "KP", "KR", "KW", "KG", "LA", "LV", "LB", "LT", "LU", "MY", "MT", "MX", "MN", "MA", "MU", "MM", "NA", "NP", "NL", "NZ", "NG", "NO", "OM", "PK", "PA", "PE", "PH", "PL", "PT", "QA", "RO", "RU", "RW", "SA", "SN", "RS", "SC", "SK", "SI", "ZA", "ES", "LK", "SE", "CH", "TW", "TZ", "TH", "TN", "TR", "UA", "AE", "GB", "US", "UY", "VE", "VN", "ZM", "ZW"];
const placeholder = <T extends object>(r: T) => ({ ...r, is_template_placeholder: true });
ALL_COUNTRY_CODES.forEach(cc => {
  if (!HOLIDAY_RULES[cc]) HOLIDAY_RULES[cc] = [];
  const names = HOLIDAY_RULES[cc].map(r => r.name);
  if (!names.includes("New Year's Day")) HOLIDAY_RULES[cc].push(placeholder(fixed(1, 1, "New Year's Day", "public", "unsourced")));
});
