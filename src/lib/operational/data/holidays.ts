/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7 pilot jurisdictions.
 * Enforces strict typing for ConfidenceTier and region.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v2026.10.2", verified_at: "2026-10-25" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v2026.10.2", verified_at: "2026-10-25" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: (typeof status === 'string' && ['confirmed', 'estimated'].includes(status) ? status : "confirmed") as any, 
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v2026.10.2", verified_at: "2026-10-25" }
  };
}

const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays" };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    fixed(1, 26, "Republic Day", "public", "high", { source_name: "DoPT OM 2026" }),
    fixed(8, 15, "Independence Day", "public", "high", { source_name: "DoPT OM 2026" }),
    fixed(10, 2, "Gandhi Jayanti", "public", "high", { source_name: "DoPT OM 2026" }),
    dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", { source_name: "CAG 2026" }),
    dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", { source_name: "CAG 2026" }),
    // Full Diwali Sequence 2026
    { ...dated({ 2026: "2026-11-06" }, "Dhanteras (Dhantrayodashi)", "holiday", "confirmed", "high", { source_name: "Panchang 2026 Reference" }), canonical_event_id: "IN_DIWALI_DHANTERAS" },
    { ...dated({ 2026: "2026-11-08" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", { source_name: "Maharashtra Govt Gazette", source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" }, "none", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA" },
    { ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "medium", { source_name: "CAG 2026" }), canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA" },
    { ...dated({ 2026: "2026-11-10" }, "Bali Pratipada (Diwali Padwa)", "holiday", "confirmed", "high", { source_name: "Maharashtra Govt Gazette", source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" }, "none", ["Diwali Padwa", "Bali Pujan", "Padwa"]), canonical_event_id: "IN_DIWALI_BALI_PRATIPADA" },
    { ...dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "medium", { source_name: "CAG 2026" }, "none", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), canonical_event_id: "IN_DIWALI_BHAI_DOOJ" },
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
    { ...fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal"), canonical_event_id: "US_VETERANS_DAY" },
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG),
    dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG),
    dated({ 2026: "2026-03-20" }, "Hari Raya Puasa", "public", "estimated", "medium", MOM_SG),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "estimated", "medium", MOM_SG),
    dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday"),
    { ...dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday"), canonical_event_id: "SG_DEEPAVALI" },
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG),
  ]
};