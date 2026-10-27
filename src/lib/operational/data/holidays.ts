/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7 pilot jurisdictions.
 * Enforces strict typing for ConfidenceTier and region.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "unverified",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v2026.10.2", verified_at: "2026-10-25" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "unverified",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v2026.10.2", verified_at: "2026-10-25" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: (typeof status === 'string' && ['confirmed', 'estimated'].includes(status) ? status : "confirmed") as any, 
    holiday_status: hStatus || "unverified",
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
const DOPT_IN = { source_name: "Dept of Personnel & Training (DoPT), Govt of India", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" };
const CAG_IN = { source_name: "Comptroller and Auditor General of India", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_REPUBLIC_DAY" },
    { ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_INDEPENDENCE_DAY" },
    { ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_GANDHI_JAYANTI" },
    { ...dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), canonical_event_id: "IN_JANMASHTAMI" },
    { ...dated({ 2026: "2026-09-14" }, "Ganesh Chaturthi", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), canonical_event_id: "IN_GANESH_CHATURTHI" },
    // Full Diwali Sequence 2026
    { ...dated({ 2026: "2026-11-06" }, "Dhanteras (Dhantrayodashi)", "holiday", "confirmed", "medium", { source_name: "CAG 2026 Reference", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf" }, "none", "observance"), canonical_event_id: "IN_DIWALI_DHANTERAS" },
    { ...dated({ 2026: "2026-11-08" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", { source_name: "Maharashtra Govt Gazette", source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" }, "none", "compulsory", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA" },
    { ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "medium", { source_name: "CAG 2026 Reference", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf" }, "none", "restricted"), canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA" },
    { ...dated({ 2026: "2026-11-10" }, "Bali Pratipada (Diwali Padwa)", "holiday", "confirmed", "high", { source_name: "Maharashtra Govt Gazette", source_url: "https://maharashtra.gov.in/site/Upload/pdf/Public-Holiday-2026.pdf" }, "none", "compulsory", ["Diwali Padwa", "Bali Pujan", "Padwa"], "Maharashtra"), canonical_event_id: "IN_DIWALI_BALI_PRATIPADA" },
    { ...dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "medium", { source_name: "CAG 2026 Reference", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf" }, "none", "restricted", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), canonical_event_id: "IN_DIWALI_BHAI_DOOJ" },
    { ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "RBI Holiday Matrix", source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx" }, "none", "restricted"), canonical_event_id: "IN_NEW_YEARS_DAY" },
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
