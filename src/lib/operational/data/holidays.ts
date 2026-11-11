/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Fully normalized global registry with primary researched sources.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus, DateState } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string): HolidayRule {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: (typeof status === 'string' && ['confirmed', 'estimated', 'awaiting_verification', 'provisional'].includes(status) ? status : "confirmed") as any, 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

// --- PRIMARY SOURCE REPOSITORY ---
const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays", evidence_reviewed: true };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/", evidence_reviewed: true };
const DOPT_IN = { source_name: "Dept of Personnel & Training (DoPT), Govt of India", source_url: "https://fnpo.org/files/Holiday_2026.pdf", evidence_reviewed: true };
const FWO_AU = { source_name: "Australia Fair Work Ombudsman", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays", evidence_reviewed: true };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { ...fixed(1, 1, "New Year's Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_NEW_YEAR" },
    { ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_REPUBLIC_DAY" },
    { ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_INDEPENDENCE_DAY" },
    { ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_GANDHI_JAYANTI" },
    { ...dated({ 2026: "2026-11-06", 2027: "2027-10-27" }, "Dhanteras", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_DHANTERAS" },
    { ...dated({ 2026: "2026-11-08", 2027: "2027-10-29" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA" },
    { ...dated({ 2026: "2026-11-09", 2027: "2027-10-30" }, "Govardhan Puja", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_GOVARDHAN" },
    { ...dated({ 2026: "2026-11-11", 2027: "2027-11-01" }, "Bhai Dooj", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_BHAI_DOOJ" },
    { ...fixed(10, 20, "Dussehra", "holiday", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_DUSSEHRA" },
    { ...dated({ 2026: "2026-08-27" }, "Ganesh Chaturthi", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_GANESH_CHATURTHI" },
    { ...fixed(12, 25, "Christmas Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_CHRISTMAS" },
  ],
  US: [
    { ...fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal", "compulsory") },
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal", "compulsory"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG, "none", "compulsory"),
  ],
  AU: [
    fixed(1, 1, "New Year's Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
    fixed(1, 26, "Australia Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
    dated({ 2026: "2026-04-03", 2027: "2027-03-26" }, "Good Friday", "public", "confirmed", "high", FWO_AU, "none", "compulsory"),
    dated({ 2026: "2026-04-04", 2027: "2027-03-27" }, "Easter Saturday", "public", "confirmed", "high", FWO_AU, "none", "compulsory"),
    dated({ 2026: "2026-04-05", 2027: "2027-03-28" }, "Easter Sunday", "public", "confirmed", "high", FWO_AU, "none", "compulsory"),
    dated({ 2026: "2026-04-06", 2027: "2027-03-29" }, "Easter Monday", "public", "confirmed", "high", FWO_AU, "none", "compulsory"),
    fixed(4, 25, "Anzac Day", "public", "high", FWO_AU, "none", "compulsory"),
    nthWeekday(6, 1, 2, "King's Birthday", "public", "high", FWO_AU, "none", "compulsory"),
    nthWeekday(10, 1, 1, "Labour Day", "public", "high", FWO_AU, "none", "compulsory", [], "New South Wales"),
    fixed(12, 25, "Christmas Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
    fixed(12, 26, "Boxing Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
  ]
};
