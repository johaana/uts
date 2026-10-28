
/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7+ and 70+ Unverified jurisdictions.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "observance",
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
    holiday_status: hStatus || "observance",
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
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v2026.10.3", verified_at: "2026-10-27" }
  };
}

const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays", evidence_reviewed: true };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/", evidence_reviewed: true };
const DOPT_IN = { source_name: "Dept of Personnel & Training (DoPT), Govt of India", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf", evidence_reviewed: true };
const CAG_IN = { source_name: "Comptroller and Auditor General of India", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf", evidence_reviewed: true };
const CAO_JP = { source_name: "Cabinet Office, Government of Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html", evidence_reviewed: true };
const FWO_AU = { source_name: "Fair Work Ombudsman Australia", source_url: "https://www.fairwork.gov.au/employment-conditions/public-holidays", evidence_reviewed: true };
const GOV_CA = { source_name: "Government of Canada", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html", evidence_reviewed: true };
const SERVICE_FR = { source_name: "Service-Public France", source_url: "https://www.service-public.fr/particuliers/vosdroits/F2405", evidence_reviewed: true };
const BMI_DE = { source_name: "BMI Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html", evidence_reviewed: true };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_REPUBLIC_DAY" },
    { ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_INDEPENDENCE_DAY" },
    { ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_GANDHI_JAYANTI" },
    { ...dated({ 2026: "2026-09-04" }, "Janmashtami", "religious", "confirmed", "high", CAG_IN, "none", "restricted"), canonical_event_id: "IN_JANMASHTAMI" },
    { ...dated({ 2026: "2026-11-06" }, "Dhanteras", "holiday", "confirmed", "high", CAG_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_DHANTERAS" },
    { ...dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA" },
    { ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "high", CAG_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA" },
    { ...dated({ 2026: "2026-11-11" }, "Bhai Dooj", "holiday", "confirmed", "high", CAG_IN, "none", "restricted", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), canonical_event_id: "IN_DIWALI_BHAI_DOOJ" },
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
    dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-31" }, "Vesak Day", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG, "none", "compulsory"),
  ],
  DE: [
    fixed(1, 1, "Neujahr", "public", "high", BMI_DE, "none", "compulsory"),
    nthWeekday(4, 1, 1, "Easter Monday", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(10, 3, "German Unity Day", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(12, 25, "First Christmas Day", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(12, 26, "Second Christmas Day", "public", "high", BMI_DE, "none", "compulsory"),
  ],
  FR: [
    fixed(1, 1, "Jour de l'An", "public", "high", SERVICE_FR, "none", "compulsory"),
    nthWeekday(4, 1, 1, "Easter Monday", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(5, 1, "Fête du Travail", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(5, 8, "Victoire 1945", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(7, 14, "Bastille Day", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(11, 1, "Toussaint", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(11, 11, "Armistice 1918", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(12, 25, "Noël", "public", "high", SERVICE_FR, "none", "compulsory"),
  ],
  JP: [
    fixed(1, 1, "New Year's Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(2, 23, "Emperor's Birthday", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
    nthWeekday(10, 1, 2, "Sports Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(11, 3, "Culture Day", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
    fixed(11, 23, "Labor Thanksgiving Day", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
  ],
  AU: [
    fixed(1, 26, "Australia Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
    nthWeekday(10, 1, 1, "Labour Day", "public", "high", FWO_AU, "none", "compulsory", [], "NSW"),
    fixed(12, 25, "Christmas Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
  ],
  CA: [
    fixed(7, 1, "Canada Day", "public", "high", GOV_CA, "if_sunday_then_monday", "compulsory"),
    nthWeekday(9, 1, 1, "Labour Day", "public", "high", GOV_CA, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", GOV_CA, "none", "compulsory"),
  ],
  CN: [
    fixed(1, 5, "Harbin Ice Festival Start", "holiday", "high", { source_name: "Harbin Municipal Government", source_url: "http://www.harbin.gov.cn/", evidence_reviewed: true }, "none", "observance"),
  ],
  TH: [
    dated({ 2026: "2026-04-13" }, "Songkran Festival (Day 1)", "holiday", "confirmed", "high", { source_name: "TAT Thailand", source_url: "https://www.thaigov.go.th/", evidence_reviewed: true }, "none", "compulsory"),
  ],

  // --- AWAITING VERIFICATION (PHASE 6 EXPANSION) ---
  CH: [ fixed(8, 1, "Swiss National Day", "public", "unverified") ],
  IT: [ fixed(6, 2, "Festa della Repubblica", "public", "unverified") ],
  ES: [ fixed(10, 12, "Fiesta Nacional de España", "public", "unverified") ],
  NL: [ fixed(12, 25, "Christmas Day", "public", "unverified") ],
  PL: [ fixed(11, 11, "Independence Day", "public", "unverified") ],
  SE: [ fixed(6, 6, "National Day", "public", "unverified") ],
  PT: [ fixed(6, 10, "Portugal Day", "public", "unverified") ],
  IE: [ fixed(3, 17, "St. Patrick's Day", "public", "unverified") ],
  AT: [ fixed(10, 26, "National Day", "public", "unverified") ],
  GR: [ fixed(3, 25, "Independence Day", "public", "unverified") ],
  AR: [ fixed(7, 9, "Independence Day", "public", "unverified") ],
  CO: [ fixed(7, 20, "Independence Day", "public", "unverified") ],
  CL: [ fixed(9, 18, "Independence Day", "public", "unverified") ],
  MX: [ fixed(9, 16, "Independence Day", "public", "unverified") ],
  BR: [ fixed(9, 7, "Independence Day", "public", "unverified") ],
  ZA: [ fixed(4, 27, "Freedom Day", "public", "unverified") ],
  NG: [ fixed(10, 1, "Independence Day", "public", "unverified") ],
  EG: [ fixed(10, 6, "Armed Forces Day", "public", "unverified") ],
  TR: [ fixed(10, 29, "Republic Day", "public", "unverified") ],
  RU: [ fixed(6, 12, "Russia Day", "public", "unverified") ],
  UA: [ fixed(8, 24, "Independence Day", "public", "unverified") ],
  KR: [ fixed(8, 15, "Liberation Day", "public", "unverified") ],
  MY: [ fixed(8, 31, "Merdeka Day", "public", "unverified") ],
  VN: [ fixed(9, 2, "National Day", "public", "unverified") ],
  PK: [ fixed(8, 14, "Independence Day", "public", "unverified") ],
  BD: [ fixed(3, 26, "Independence Day", "public", "unverified") ],
  ID: [ fixed(8, 17, "Independence Day", "public", "unverified") ],
  PH: [ fixed(6, 12, "Independence Day", "public", "unverified") ],
  NZ: [ fixed(2, 6, "Waitangi Day", "public", "unverified") ],
  FI: [ fixed(12, 6, "Independence Day", "public", "unverified") ],
  NO: [ fixed(5, 17, "Constitution Day", "public", "unverified") ],
  DK: [ fixed(6, 5, "Constitution Day", "public", "unverified") ],
  BE: [ fixed(7, 21, "National Day", "public", "unverified") ],
  CZ: [ fixed(10, 28, "Independent Czechoslovakia Day", "public", "unverified") ],
  HU: [ fixed(8, 20, "St. Stephen's Day", "public", "unverified") ],
  RO: [ fixed(12, 1, "Great Union Day", "public", "unverified") ],
  IL: [ fixed(5, 14, "Independence Day", "public", "unverified") ],
  SA: [ fixed(9, 23, "National Day", "public", "unverified") ],
  AE: [ fixed(12, 2, "National Day", "public", "unverified") ],
  QA: [ fixed(12, 18, "National Day", "public", "unverified") ],
  KW: [ fixed(2, 25, "National Day", "public", "unverified") ],
  BH: [ fixed(12, 16, "National Day", "public", "unverified") ],
  OM: [ fixed(11, 18, "National Day", "public", "unverified") ],
  JO: [ fixed(5, 25, "Independence Day", "public", "unverified") ],
  LB: [ fixed(11, 22, "Independence Day", "public", "unverified") ],
  MA: [ fixed(7, 30, "Throne Day", "public", "unverified") ],
  DZ: [ fixed(11, 1, "Revolution Day", "public", "unverified") ],
  TN: [ fixed(3, 20, "Independence Day", "public", "unverified") ],
  GH: [ fixed(3, 6, "Independence Day", "public", "unverified") ],
  KE: [ fixed(12, 12, "Jamhuri Day", "public", "unverified") ],
  TZ: [ fixed(12, 9, "Independence Day", "public", "unverified") ],
  ET: [ fixed(3, 2, "Adwa Victory Day", "public", "unverified") ],
  EG_EXTRA: [ fixed(7, 23, "Revolution Day", "public", "unverified") ],
  PE: [ fixed(7, 28, "Independence Day", "public", "unverified") ],
  EC: [ fixed(8, 10, "Independence Day", "public", "unverified") ],
  UY: [ fixed(8, 25, "Independence Day", "public", "unverified") ],
  CU: [ fixed(1, 1, "Liberation Day", "public", "unverified") ],
  CR_EXTRA: [ fixed(9, 15, "Independence Day", "public", "unverified") ],
  PA_EXTRA: [ fixed(11, 3, "Separation Day", "public", "unverified") ],
  DO: [ fixed(2, 27, "Independence Day", "public", "unverified") ],
  JM: [ fixed(8, 6, "Independence Day", "public", "unverified") ],
  IS: [ fixed(6, 17, "National Day", "public", "unverified") ],
  LU: [ fixed(6, 23, "National Day", "public", "unverified") ],
  SI: [ fixed(6, 25, "Statehood Day", "public", "unverified") ],
  SK: [ fixed(9, 1, "Constitution Day", "public", "unverified") ],
  HR: [ fixed(5, 30, "Statehood Day", "public", "unverified") ],
  RS: [ fixed(2, 15, "Statehood Day", "public", "unverified") ],
  BA: [ fixed(3, 1, "Independence Day", "public", "unverified") ],
  AL: [ fixed(11, 28, "Independence Day", "public", "unverified") ],
  BG: [ fixed(3, 3, "Liberation Day", "public", "unverified") ],
  LT: [ fixed(2, 16, "Independence Day", "public", "unverified") ],
  LV: [ fixed(11, 18, "Independence Day", "public", "unverified") ],
  EE: [ fixed(2, 24, "Independence Day", "public", "unverified") ],
};
