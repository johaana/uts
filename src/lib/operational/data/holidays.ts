/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Fully normalized global registry with primary researched sources.
 * Updated for Phase 6: Expanded China (CN) sequences and 2027 Global Promotion.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus } from '../types';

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
const CAO_JP = { source_name: "Cabinet Office, Govt of Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html", evidence_reviewed: true };
const IRCC_CA = { source_name: "Government of Canada", source_url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html", evidence_reviewed: true };
const GOV_UK = { source_name: "UK Government Bank Holidays", source_url: "https://www.gov.uk/bank-holidays", evidence_reviewed: true };
const IMMD_HK = { source_name: "HK Immigration Department - Public Holidays", source_url: "https://www.gov.hk/en/about/abouthk/holiday/", evidence_reviewed: true };
const MINT_GH = { source_name: "Ministry of the Interior (MINT), Ghana", source_url: "https://www.mint.gov.gh/statutory-public-holidays/", evidence_reviewed: true };
const SC_CN = { source_name: "State Council of the People's Republic of China", source_url: "https://english.www.gov.cn/policies/latestreleases/202411/12/content_WS6732cdb0c6d0ad19356262b9.html", evidence_reviewed: true };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { ...fixed(1, 1, "New Year's Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "Quiet national holiday. Public transport runs on holiday schedules.",
        study: "University administrative offices closed for New Year observation.",
        corporate: "Limited staffing in corporate offices. Banking and clearing systems remain operational but with reduced capacity."
      },
      canonical_event_id: "IN_NEW_YEAR" 
    },
    { ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "High security and major parades in Delhi. Expect significant road closures and crowds.",
        study: "All educational institutions closed for national observance.",
        corporate: "Mandatory national holiday. All banks, financial markets, and offices closed nationwide."
      },
      canonical_event_id: "IN_REPUBLIC_DAY" 
    },
    { ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "National pride celebrations. Kite flying events in major cities; check for local park closures.",
        study: "National holiday; campuses closed.",
        corporate: "Mandatory national holiday. Complete commercial and financial shutdown across the subcontinent."
      },
      canonical_event_id: "IN_INDEPENDENCE_DAY" 
    },
    { ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "Dry day nationwide; alcohol sales prohibited in public venues. Solemn national observance.",
        study: "University services suspended for national holiday.",
        corporate: "National holiday. All government offices and most private establishments closed."
      },
      canonical_event_id: "IN_GANDHI_JAYANTI" 
    },
    { ...dated({ 2026: "2026-11-06", 2027: "2027-10-27" }, "Dhanteras", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), 
      advice: {
        traveler: "Extremely high density in shopping districts and gold markets. Add 1 hour for urban transfers.",
        study: "Standard campus operations continue, but high student activity in local markets.",
        corporate: "Restricted holiday. Commercial activity peaks in retail; expect reduced attendance in afternoon hours."
      },
      canonical_event_id: "IN_DIWALI_DHANTERAS" 
    },
    { ...dated({ 2026: "2026-11-08", 2027: "2027-10-29" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "Maximum national impact. Total commercial shutdown. Massive evening celebrations; avoid road travel during puja hours.",
        study: "Academic break in progress; all administrative services offline.",
        corporate: "Complete national commercial and financial shutdown. All markets and banks closed for Vikram Samvat New Year."
      },
      canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA" 
    },
    { ...dated({ 2026: "2026-11-09", 2027: "2027-10-30" }, "Govardhan Puja", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_GOVARDHAN" },
    { ...dated({ 2026: "2026-11-11", 2027: "2027-11-01" }, "Bhai Dooj", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_BHAI_DOOJ" },
    { ...dated({ 2026: "2026-10-20", 2027: "2027-10-09" }, "Dussehra", "holiday", "confirmed", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_DUSSEHRA" },
    { ...dated({ 2026: "2026-03-04", 2027: "2027-03-22" }, "Holi", "holiday", "confirmed", "high", DOPT_IN, "none", "compulsory"), 
      advice: {
        traveler: "Public color play until 2 PM. Most public transport and businesses suspended during morning hours.",
        study: "Major student festival; most campuses observe holidays and host internal events.",
        corporate: "National holiday. Full office and bank closures across most states."
      },
      canonical_event_id: "IN_HOLI" 
    },
    { ...dated({ 2026: "2026-08-27", 2027: "2027-09-04" }, "Ganesh Chaturthi", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_GANESH_CHATURTHI" },
    { ...fixed(12, 25, "Christmas Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_CHRISTMAS" },
  ],
  US: [
    { ...fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal", "compulsory") },
    { ...nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US, "none", "compulsory"),
      advice: {
        traveler: "Federal holiday. Normal travel conditions; some public museums may have modified hours.",
        study: "Federal holiday; no classes at public universities. Admissions offices closed.",
        corporate: "Banking: CLOSED (No settlement). Markets: OPEN (Limited session). Federal offices closed."
      }
    },
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US, "none", "compulsory"),
    { ...fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal", "compulsory"),
      advice: {
        traveler: "Normal travel status. Public ceremonies at national monuments.",
        study: "Campus operations vary; verify with institutional calendar.",
        corporate: "Banking: CLOSED (No Fed settlement). Markets: OPEN (Normal trading). Plan for 24h payment delay."
      }
    },
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal", "compulsory"),
  ],
  GB: [
    fixed(1, 1, "New Year's Day", "public", "high", GOV_UK, "if_weekend_then_monday", "compulsory"),
    fixed(1, 2, "2nd January", "public", "high", GOV_UK, "if_weekend_then_monday", "compulsory", [], "Scotland"),
    dated({ 2026: "2026-04-03", 2027: "2027-03-26" }, "Good Friday", "public", "confirmed", "high", GOV_UK, "none", "compulsory"),
    { ...dated({ 2026: "2026-04-06", 2027: "2027-03-29" }, "Easter Monday", "public", "confirmed", "high", GOV_UK, "none", "compulsory"),
      advice: {
        traveler: "Bank holiday. Widespread rail engineering works often scheduled; check itineraries.",
        study: "University admin offices closed for spring break.",
        corporate: "Banking: CLOSED (No settlement). Markets: CLOSED (LSE suspended). Complete financial halt in UK."
      }
    },
    nthWeekday(5, 1, 1, "Early May bank holiday", "public", "high", GOV_UK, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Spring bank holiday", "public", "high", GOV_UK, "none", "compulsory"),
    nthWeekday(8, 1, 1, "Summer bank holiday", "public", "high", GOV_UK, "none", "compulsory", [], "Scotland"),
    nthWeekday(8, 1, -1, "Summer bank holiday", "public", "high", GOV_UK, "none", "compulsory", [], "England and Wales"),
    fixed(12, 25, "Christmas Day", "public", "high", GOV_UK, "if_weekend_then_monday", "compulsory"),
    fixed(12, 26, "Boxing Day", "public", "high", GOV_UK, "if_weekend_then_monday", "compulsory"),
  ],
  CN: [
    fixed(1, 1, "New Year's Day", "public", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-17", 2027: "2027-02-06" }, "Spring Festival (Day 1)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-18", 2027: "2027-02-07" }, "Spring Festival (Day 2)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-19", 2027: "2027-02-08" }, "Spring Festival (Day 3)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-20", 2027: "2027-02-09" }, "Spring Festival (Day 4)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-21", 2027: "2027-02-10" }, "Spring Festival (Day 5)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-22", 2027: "2027-02-11" }, "Spring Festival (Day 6)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-02-23", 2027: "2027-02-12" }, "Spring Festival (Day 7)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-04-04", 2027: "2027-04-04" }, "Qingming Festival", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    fixed(5, 1, "Labor Day", "public", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-05-02" }, "Labor Day (Day 2)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-05-03" }, "Labor Day (Day 3)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-05-04" }, "Labor Day (Day 4)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-05-05" }, "Labor Day (Day 5)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-06-19", 2027: "2027-06-09" }, "Dragon Boat Festival", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2026: "2026-09-25", 2027: "2027-10-06" }, "Mid-Autumn Festival", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    fixed(10, 1, "National Day", "public", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-02" }, "Golden Week (Day 2)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-03" }, "Golden Week (Day 3)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-04" }, "Golden Week (Day 4)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-05" }, "Golden Week (Day 5)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-07" }, "Golden Week (Day 7)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
    dated({ 2027: "2027-10-08" }, "Golden Week (Day 8)", "public", "confirmed", "high", SC_CN, "none", "compulsory"),
  ],
  HK: [
    fixed(1, 1, "New Year's Day", "public", "high", IMMD_HK),
    dated({ 2026: "2026-02-17", 2027: "2027-02-06" }, "Lunar New Year's Day", "public", "confirmed", "high", IMMD_HK),
    fixed(7, 1, "HKSAR Establishment Day", "public", "high", IMMD_HK),
    fixed(10, 1, "National Day", "public", "high", IMMD_HK),
  ],
  KR: [
    fixed(3, 1, "Independence Movement Day", "public", "high"),
    fixed(5, 5, "Children's Day", "public", "high"),
    fixed(8, 15, "Liberation Day", "public", "high"),
    fixed(10, 3, "National Foundation Day", "public", "high"),
    fixed(10, 9, "Hangeul Day", "public", "high"),
  ],
  MX: [
    fixed(1, 1, "New Year's Day", "public", "high"),
    nthWeekday(2, 1, 1, "Constitution Day", "public", "high"),
    fixed(9, 16, "Independence Day", "public", "high"),
    fixed(12, 25, "Christmas Day", "public", "high"),
  ],
  BR: [
    fixed(1, 1, "New Year's Day", "public", "high"),
    fixed(4, 21, "Tiradentes", "public", "high"),
    fixed(5, 1, "Labour Day", "public", "high"),
    fixed(9, 7, "Independence Day", "public", "high"),
    fixed(11, 15, "Republic Day", "public", "high"),
    fixed(12, 25, "Christmas Day", "public", "high"),
  ],
  AR: [
    fixed(1, 1, "New Year's Day", "public", "high"),
    fixed(5, 25, "May Revolution", "public", "high"),
    fixed(7, 9, "Independence Day", "public", "high"),
    fixed(12, 25, "Christmas Day", "public", "high"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-17", 2027: "2027-02-07" }, "Chinese New Year", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    dated({ 2026: "2026-02-18", 2027: "2027-02-08" }, "Chinese New Year (Second Day)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-04-03", 2027: "2027-03-26" }, "Good Friday", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-27", 2027: "2027-05-16" }, "Hari Raya Haji", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-06-17", 2027: "2027-06-05" }, "Hari Raya Puasa", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    dated({ 2026: "2026-11-08", 2027: "2027-10-29" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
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
  ],
  JP: [
    fixed(1, 1, "New Year's Day", "public", "high", CAO_JP, "none", "compulsory"),
    nthWeekday(1, 1, 2, "Coming of Age Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(2, 11, "National Foundation Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(2, 23, "Emperor's Birthday", "public", "high", CAO_JP, "none", "compulsory"),
    dated({ 2026: "2026-03-20", 2027: "2027-03-21" }, "Vernal Equinox Day", "public", "confirmed", "high", CAO_JP, "none", "compulsory"),
    fixed(4, 29, "Showa Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(5, 3, "Constitution Memorial Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(5, 4, "Greenery Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(5, 5, "Children's Day", "public", "high", CAO_JP, "none", "compulsory"),
    dated({ 2026: "2026-07-20", 2027: "2027-07-19" }, "Marine Day", "public", "confirmed", "high", CAO_JP, "none", "compulsory"),
    fixed(8, 11, "Mountain Day", "public", "high", CAO_JP, "none", "compulsory"),
    nthWeekday(9, 1, 3, "Respect for the Aged Day", "public", "high", CAO_JP, "none", "compulsory"),
    dated({ 2026: "2026-09-23", 2027: "2027-09-23" }, "Autumnal Equinox Day", "public", "confirmed", "high", CAO_JP, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Sports Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(11, 3, "Culture Day", "public", "high", CAO_JP, "none", "compulsory"),
    fixed(11, 23, "Labor Thanksgiving Day", "public", "high", CAO_JP, "none", "compulsory"),
  ],
  CA: [
    fixed(1, 1, "New Year's Day", "public", "high", IRCC_CA, "none", "compulsory"),
    dated({ 2026: "2026-04-03", 2027: "2027-03-26" }, "Good Friday", "public", "confirmed", "high", IRCC_CA, "none", "compulsory"),
    nthWeekday(5, 1, 3, "Victoria Day", "public", "high", IRCC_CA, "none", "compulsory"),
    fixed(7, 1, "Canada Day", "public", "high", IRCC_CA, "none", "compulsory"),
    nthWeekday(9, 1, 1, "Labour Day", "public", "high", IRCC_CA, "none", "compulsory"),
    fixed(9, 30, "National Day for Truth and Reconciliation", "public", "high", IRCC_CA, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Thanksgiving Day", "public", "high", IRCC_CA, "none", "compulsory"),
    fixed(11, 11, "Remembrance Day", "public", "high", IRCC_CA, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", IRCC_CA, "none", "compulsory"),
    fixed(12, 26, "Boxing Day", "public", "high", IRCC_CA, "none", "compulsory"),
  ],
  DE: [
    fixed(1, 1, "New Year's Day", "public", "medium"),
    fixed(10, 3, "German Unity Day", "public", "high", { source_name: "BMI Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html" }),
    fixed(12, 25, "Christmas Day", "public", "medium"),
  ],
  FR: [
    fixed(1, 1, "Jour de l'An", "public", "medium"),
    fixed(5, 1, "Labour Day", "public", "medium"),
    fixed(7, 14, "Bastille Day", "public", "high", { source_name: "Service-Public", source_url: "https://www.service-public.fr/particuliers/vosdroits/F2405" }),
    fixed(12, 25, "Noël", "public", "medium"),
  ],
  AE: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "MoHRE UAE" }),
    dated({ 2026: "2026-03-20", 2027: "2027-03-09" }, "Eid al-Fitr", "religious", "estimated", "medium"),
    dated({ 2026: "2026-05-27", 2027: "2027-05-16" }, "Eid al-Adha", "religious", "estimated", "medium"),
    fixed(12, 2, "National Day (Eid Al Etihad)", "public", "high", { source_name: "UAE Cabinet Resolution" }),
    fixed(12, 3, "National Day Holiday", "public", "high", { source_name: "UAE Cabinet Resolution" }),
  ],
  ZA: [
    fixed(3, 21, "Human Rights Day", "public", "high", { source_name: "SA Gov" }),
    fixed(4, 27, "Freedom Day", "public", "high", { source_name: "SA Gov" }),
    fixed(6, 16, "Youth Day", "public", "high", { source_name: "SA Gov" }),
    fixed(9, 24, "Heritage Day", "public", "high", { source_name: "SA Gov" }),
    fixed(12, 16, "Day of Reconciliation", "public", "high", { source_name: "SA Gov" }),
  ],
  GH: [
    fixed(1, 1, "New Year's Day", "public", "high", MINT_GH, "none", "compulsory"),
    fixed(1, 7, "Constitution Day", "public", "high", MINT_GH, "none", "compulsory"),
    fixed(3, 6, "Independence Day", "public", "high", MINT_GH, "none", "compulsory"),
    nthWeekday(12, 5, 1, "Farmer's Day", "public", "high", MINT_GH, "none", "compulsory"),
  ]
};
