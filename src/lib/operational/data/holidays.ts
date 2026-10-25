/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Enforces strict 11-day statutory schedules for US and Singapore.
 */
import { HolidayRule, SourceEvidence, ConfidenceTier, UserPurpose, ObservedStrategy } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    version_info: { version: "v2026.10.1", verified_at: "2026-09-08" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : "unsourced", 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    version_info: { version: "v2026.10.1", verified_at: "2026-09-08" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: any, evidence?: any, strategy?: ObservedStrategy, aliases?: string[]): any {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: status || "confirmed", 
    confidence: typeof confidence === 'string' ? confidence : (typeof status === 'string' && !['confirmed', 'estimated'].includes(status) ? status : "unsourced"), 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || null, 
    observed_strategy: strategy || "none",
    version_info: { version: "v2026.10.1", verified_at: "2026-09-08" }
  };
}

export const HOLIDAY_RULES: Record<string, any[]> = {
  IN: [
    fixed(1, 26, "Republic Day", "public", "high", { source_name: "DoPT OM 2026", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }),
    fixed(8, 15, "Independence Day", "public", "high", { source_name: "DoPT OM 2026" }),
    fixed(10, 2, "Gandhi Jayanti", "public", "high", { source_name: "DoPT OM 2026" }),
    dated({ 2026: "2026-09-04", 2027: "2027-08-25", 2028: "2028-08-14" }, "Janmashtami", "religious", "confirmed", "high", { source_name: "CAG 2026", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }),
    dated({ 2026: "2026-09-14", 2027: "2027-09-04", 2028: "2028-08-24" }, "Ganesh Chaturthi", "religious", "confirmed", "high", { source_name: "CAG 2026" }),
    dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali", "public", "confirmed", "high", { 
      source_name: "DoPT OM F.No.12/2/2023-JCA, Annexure-I (Delhi/New Delhi date). Regional variant: some state offices instead gazette Naraka Chaturdasi, 7 Nov 2026, under the same OM's local-variation provision.",
      source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" 
    }, "none", ["Lakshmi Pujan", "Deepavali"]),
    dated({ 2026: "2026-11-11", 2027: "2027-10-31", 2028: "2028-10-20" }, "Bhai Dooj", "religious", "confirmed", "high", { source_name: "CAG 2026" }, "none", ["Bhaubeej", "Bhai Bij"]),
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "DoPT OM 2026" }),
  ],
  US: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "OPM 2026" }, "us_federal"),
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", { source_name: "OPM 2026" }),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", { source_name: "OPM 2026" }),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", { source_name: "OPM 2026" }),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", { source_name: "OPM 2026" }, "us_federal"),
    fixed(7, 4, "Independence Day", "public", "high", { source_name: "OPM 2026" }, "us_federal"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", { source_name: "OPM 2026" }),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", { source_name: "OPM 2026" }),
    fixed(11, 11, "Veterans Day", "public", "high", { source_name: "OPM 2026" }, "us_federal"),
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", { source_name: "OPM 2026" }),
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "OPM 2026" }, "us_federal"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-02-17", 2027: "2027-02-06", 2028: "2028-01-26" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-02-18", 2027: "2027-02-07", 2028: "2028-01-27" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-03-20", 2027: "2027-03-09", 2028: "2028-02-26" }, "Hari Raya Puasa", "public", "estimated", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-04-03", 2027: "2027-03-26", 2028: "2028-04-14" }, "Good Friday", "public", "confirmed", "high", { source_name: "MOM SG 2026" }),
    fixed(5, 1, "Labour Day", "public", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-05-27", 2027: "2027-05-16", 2028: "2028-05-04" }, "Hari Raya Haji", "public", "estimated", "high", { source_name: "MOM SG 2026" }),
    dated({ 2026: "2026-05-31", 2027: "2027-05-20", 2028: "2028-05-08" }, "Vesak Day", "public", "confirmed", "high", { source_name: "MOM SG 2026" }, "if_sunday_then_monday"),
    fixed(8, 9, "National Day", "public", "high", { source_name: "MOM SG 2026" }, "if_sunday_then_monday"),
    dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Deepavali", "public", "confirmed", "high", { source_name: "MOM SG 2026" }, "if_sunday_then_monday"),
    fixed(12, 25, "Christmas Day", "public", "high", { source_name: "MOM SG 2026" }),
  ]
};

const ALL_COUNTRY_CODES = ["AF", "AL", "DZ", "AD", "AO", "AG", "AR", "AM", "AU", "AT", "AZ", "BS", "BH", "BD", "BB", "BY", "BE", "BZ", "BJ", "BT", "BO", "BA", "BW", "BR", "BN", "BG", "BF", "BI", "CV", "KH", "CM", "CA", "CF", "TD", "CL", "CN", "CO", "KM", "CG", "CD", "CR", "CI", "HR", "CU", "CY", "CZ", "DK", "DJ", "DM", "DO", "EC", "EG", "SV", "GQ", "ER", "EE", "ET", "FJ", "FI", "GA", "GM", "GE", "GH", "GR", "GD", "GT", "GN", "GW", "GY", "HT", "HN", "HK", "HU", "IS", "ID", "IR", "IQ", "IE", "IL", "IT", "JM", "JO", "KZ", "KE", "KI", "KP", "KR", "KW", "KG", "LA", "LV", "LB", "LT", "LU", "MY", "MT", "MX", "MN", "MA", "MU", "MM", "NA", "NP", "NL", "NZ", "NG", "NO", "OM", "PK", "PA", "PE", "PH", "PL", "PT", "QA", "RO", "RU", "RW", "SA", "SN", "RS", "SC", "SK", "SI", "ZA", "ES", "LK", "SE", "CH", "TW", "TZ", "TH", "TN", "TR", "UA", "AE", "GB", "US", "UY", "VE", "VN", "ZM", "ZW"];
const placeholder = <T extends object>(r: T) => ({ ...r, is_template_placeholder: true });
ALL_COUNTRY_CODES.forEach(cc => {
  if (!HOLIDAY_RULES[cc]) HOLIDAY_RULES[cc] = [];
  const names = HOLIDAY_RULES[cc].map(r => r.name);
  if (!names.includes("New Year's Day")) HOLIDAY_RULES[cc].push(placeholder(fixed(1, 1, "New Year's Day", "public", "unsourced")));
});
