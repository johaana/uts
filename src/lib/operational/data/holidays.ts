

/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Expanded statutory schedules for G7+ pilot jurisdictions.
 * Narrative Audit: Applied human-first advisories.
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
      ...dated({ 2026: "2026-11-06" }, "Dhanteras (Dhantrayodashi)", "holiday", "confirmed", "high", { 
        source_name: "SAI India Closed and Restricted Holidays 2026", 
        source_url: "https://saiindia.gov.in/uploads/media/Closed-amp-Restricted-Holiday-2026-0695751ecda5878-22854771.pdf",
        evidence_reviewed: true 
      }, "none", "restricted"), 
      canonical_event_id: "IN_DIWALI_DHANTERAS",
      advice: {
        traveler: "A major shopping day for gold and utensils. Recognised as a restricted holiday by some government institutions (SAI India). Markets will be extremely crowded.",
        study: "Normal academic operations; avoid the main market areas for errands today.",
        corporate: "Normal working day, but expect heavy local traffic impacting employee commute and on-site meetings."
      }
    },
    { 
      ...dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory", ["Lakshmi Pujan", "Laxmi Pujan", "Deepavali"]), 
      canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
      advice: {
        traveler: "The world's largest festival of lights. This is a total national holiday with compulsory commercial shutdowns. Banks, markets, and offices are offline.",
        study: "All universities closed for the festive break. Administration is offline for 3-5 days.",
        corporate: "Maximum operational impact. Full national shutdown of all financial markets and logistics hubs. No banking transactions today."
      }
    },
    { 
      ...dated({ 2026: "2026-11-09" }, "Govardhan Puja", "holiday", "confirmed", "high", CAG_IN, "none", "restricted"), 
      canonical_event_id: "IN_DIWALI_GOVARDHAN_PUJA",
      advice: {
        traveler: "A day of community prayer and offerings. While government offices are restricted, many private businesses remain closed following the primary Diwali day.",
        study: "Institutional break continues in most regions; administration is offline.",
        corporate: "Optional holiday for staff. Expect low staffing levels and reduced market activity today."
      }
    },
    { 
      ...dated({ 2026: "2026-11-11" }, "Bhai Dooj / Bhaubeej", "holiday", "confirmed", "high", CAG_IN, "none", "restricted", ["Bhaubeej", "Bhai Bij", "Bhau Beej"]), 
      canonical_event_id: "IN_DIWALI_BHAI_DOOJ",
      advice: {
        traveler: "Celebrating the bond between brothers and sisters. Local travel demand remains high as families visit each other. Expect some restricted government services and busy railways.",
        study: "Normal academic operations; campus support might be limited.",
        corporate: "Optional holiday. Normal business activity begins to resume, but expect slower response times."
      }
    },
    { 
      ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "RBI Holiday Matrix 2026", source_url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx", evidence_reviewed: true }, "none", "restricted"), 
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
      ...fixed(10, 3, "German Unity Day", "public", "high", BMI_DE, "none", "compulsory"),
      advice: {
        traveler: "National day of celebration. Expect all government offices and banks to be closed nationwide. Retail availability varies by state.",
        study: "University administration and campus services are offline.",
        corporate: "German financial markets (Xetra) and bank clearing are suspended today."
      }
    },
    fixed(1, 1, "Neujahr (New Year's Day)", "public", "high", BMI_DE, "none", "compulsory"),
    nthWeekday(4, 1, 1, "Easter Monday", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(12, 25, "First Christmas Day", "public", "high", BMI_DE, "none", "compulsory"),
    fixed(12, 26, "Second Christmas Day", "public", "high", BMI_DE, "none", "compulsory"),
  ],
  FR: [
    {
      ...fixed(7, 14, "Bastille Day", "public", "high", SERVICE_FR, "none", "compulsory"),
      advice: {
        traveler: "The French National Day. Spectacular military parades and fireworks, especially in Paris. Tip: Widespread closures of public offices and museums.",
        study: "University administration closed.",
        corporate: "French banking and financial markets offline."
      }
    },
    fixed(1, 1, "Jour de l'An (New Year's Day)", "public", "high", SERVICE_FR, "none", "compulsory"),
    nthWeekday(4, 1, 1, "Lundi de Pâques (Easter Monday)", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(5, 1, "Fête du Travail", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(5, 8, "Victoire 1945", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(11, 1, "Toussaint (All Saints' Day)", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(11, 11, "Armistice 1918", "public", "high", SERVICE_FR, "none", "compulsory"),
    fixed(12, 25, "Noël (Christmas Day)", "public", "high", SERVICE_FR, "none", "compulsory"),
  ],
  JP: [
    {
      ...fixed(1, 1, "New Year's Day", "public", "high", CAO_JP, "none", "compulsory"),
      advice: {
        traveler: "A very significant holiday in Japan. Most businesses, including major department stores and museums, will be closed for 1-3 days.",
        study: "University campuses fully closed.",
        corporate: "Full market and banking shutdown. High operational inactivity in the Japanese corridor."
      }
    },
    {
      ...fixed(2, 23, "Emperor's Birthday", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
      advice: {
        traveler: "Celebrating the current Emperor. Public ceremonies at the Imperial Palace. Expect banks and government offices to be closed.",
        study: "National holiday; no classes or admin services.",
        corporate: "Japan Exchange Group (JPX) closed. Banking settlements suspended."
      }
    },
    {
      ...nthWeekday(10, 1, 2, "Sports Day", "public", "high", CAO_JP, "none", "compulsory"),
      advice: {
        traveler: "A national holiday encouraging an active lifestyle. Expect all banks and government offices to be closed. Tip: Public parks and sport centers will be highly active.",
        study: "University administration offline.",
        corporate: "Market holiday; financial transactions will face 24-hour latency."
      }
    },
    {
      ...fixed(11, 3, "Culture Day", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
      advice: {
        traveler: "A day to promote culture and the arts. Many museums offer free entry. Tip: Expect major tourist sites to be crowded.",
        study: "Institutional holiday; administrative services offline.",
        corporate: "Japan financial markets closed for the observance."
      }
    },
    {
      ...fixed(11, 23, "Labor Thanksgiving Day", "public", "high", CAO_JP, "if_sunday_then_monday", "compulsory"),
      advice: {
        traveler: "A day of gratitude for work and production. Schools and government offices are closed. Many stores and restaurants remain open.",
        study: "Academic holiday; no classes.",
        corporate: "Banking and stock markets closed. Logistics may face slight delays due to reduced staffing."
      }
    }
  ],
  AU: [
    {
      ...fixed(1, 26, "Australia Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
      advice: {
        traveler: "The national day of Australia. Expect community events, fireworks, and full closure of all banks and public offices.",
        study: "Campus services offline.",
        corporate: "National banking holiday; no settlement processing in the AUD corridor."
      }
    },
    {
      ...nthWeekday(10, 1, 1, "Labour Day", "public", "high", FWO_AU, "none", "compulsory", ["NSW", "ACT", "SA"]),
      advice: {
        traveler: "Regional public holiday in NSW, ACT, and SA. Expect banks and government offices to be closed in these states. Tip: Popular coastal spots will be crowded.",
        study: "State-specific university closures apply.",
        corporate: "Regional bank holiday; market activity in Sydney (ASX) is suspended today."
      }
    },
    {
      ...fixed(12, 25, "Christmas Day", "public", "high", FWO_AU, "if_weekend_then_monday", "compulsory"),
      advice: {
        traveler: "Total national holiday. Almost all businesses, including retail and supermarkets, are closed. Public transport follows a very limited schedule.",
        study: "Full university shutdown.",
        corporate: "Complete market and logistics shutdown."
      }
    }
  ],
  CA: [
    {
      ...fixed(7, 1, "Canada Day", "public", "high", GOV_CA, "if_sunday_then_monday", "compulsory"),
      advice: {
        traveler: "Celebrating the anniversary of Confederation. Expect large public gatherings and fireworks in major cities. All government offices and banks are closed.",
        study: "Campus administration offline.",
        corporate: "National bank and market (TSX) holiday."
      }
    },
    {
      ...nthWeekday(9, 1, 1, "Labour Day", "public", "high", GOV_CA, "none", "compulsory"),
      advice: {
        traveler: "The final long weekend of summer. Expect total closure of schools, government offices, and banks. Tip: Heavy highway traffic expected as families return from summer retreats.",
        study: "Academic session break; admissions offices are closed.",
        corporate: "Full market shutdown. Expect 48-hour latency in Canadian business communications."
      }
    },
    {
      ...fixed(12, 25, "Christmas Day", "public", "high", GOV_CA, "none", "compulsory"),
      advice: {
        traveler: "Statutory national holiday. Expect full closure of all banks, government offices, and major retail outlets.",
        study: "Universities on winter break.",
        corporate: "Total commercial shutdown across all Canadian provinces."
      }
    }
  ],
  CN: [
    {
      ...fixed(1, 5, "Harbin Ice Festival Start", "holiday", "high", { source_name: "Harbin Municipal Government", source_url: "http://www.harbin.gov.cn/", evidence_reviewed: true }, "none", "observance"),
      advice: {
        traveler: "The official opening of the world's largest ice festival. Extreme hotel demand and high tourist density in Harbin. Public offices remain open.",
        study: "Normal academic operations.",
        corporate: "No impact on national business days."
      }
    }
  ],
  TH: [
    {
      ...dated({ 2026: "2026-04-13" }, "Songkran Festival (Day 1)", "holiday", "confirmed", "high", { source_name: "Tourism Authority of Thailand (TAT)", source_url: "https://www.thaigov.go.th/", evidence_reviewed: true }, "none", "compulsory"),
      advice: {
        traveler: "The Thai New Year Water Festival. Major public water fights nationwide. Expect total closure of banks and government offices for 3 days.",
        study: "Universities closed for the new year break.",
        corporate: "Full market and banking shutdown in the Thai corridor."
      }
    }
  ]
};

