/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Verified rules for a small set of jurisdictions; all other countries carry tagged template placeholders.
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
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025)", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    fixed(8, 15, "Independence Day", "public", "high", 
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025)", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    fixed(10, 2, "Gandhi Jayanti", "public", "high", 
      { source_name: "DoPT Office Memorandum F.No.12/2/2023-JCA (3 Jul 2025)", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }
    ),
    dated({ 2026: "2026-09-04", 2027: "2027-08-25" }, "Janmashtami", "religious", "confirmed", "high", 
      { source_name: "CAG Holiday List 2026", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }
    ),
    dated({ 2026: "2026-09-14", 2027: "2027-09-04" }, "Ganesh Chaturthi", "religious", "confirmed", "high", 
      { source_name: "CAG Holiday List 2026", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-06982ddd8e2f3c2-57681843.pdf" }
    ),
    dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali", "public", "confirmed", "high", {
      source_name: "DoPT OM F.No.12/2/2023-JCA",
      source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf"
    }, "none", ["Lakshmi Pujan", "Deepavali", "Diwali Amavasya"]),
    dated({ 2026: "2026-11-11", 2027: "2027-10-31" }, "Bhai Dooj", "religious", "confirmed", "high", {
       source_name: "CAG Restricted Holiday List 2026",
       source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf"
    }, "none", ["Bhaubeej", "Bhai Bij"]),
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "DoPT OM F.No.12/2/2023-JCA", source_url: "https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/Holidays-Circular-2026-1.pdf" }),
  ],
  US: [
    {
      ...fixed(1, 1, "New Year's Day", "public", "high", { source_name: "OPM 2026 Federal Holidays", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }, "us_federal"),
      advice: { traveler: "Minimal impact.", study: "Admin closed.", corporate: "U.S. Federal Government holiday; federal offices closed." }
    },
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", { source_name: "OPM 2026" }),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", { source_name: "OPM 2026" }),
    {
      ...fixed(7, 4, "Independence Day", "public", "high", { source_name: "OPM 2026 Federal Holidays" }, "us_federal"),
      advice: { traveler: "High travel density.", study: "Campus closed.", corporate: "Federal holiday; federal offices closed." }
    },
    {
      ...fixed(12, 25, "Christmas Day", "public", "high", { source_name: "OPM 2026 Federal Holidays" }, "us_federal"),
      advice: { traveler: "Commercial shutdown.", study: "Winter break.", corporate: "Federal holiday; federal offices closed." }
    }
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", { source_name: "MOM Singapore 2026" }),
    dated({ 2026: "2026-02-17", 2027: "2027-02-06" }, "Chinese New Year", "public", "confirmed", "high", { source_name: "MOM Singapore 2026" }, "none", ["Lunar New Year"]),
    dated({ 2026: "2026-03-20", 2027: "2027-03-09" }, "Hari Raya Puasa", "public", "estimated", "high", { source_name: "MOM Singapore 2026" }),
    dated({ 2026: "2026-05-31", 2027: "2027-05-20" }, "Vesak Day", "public", "confirmed", "high", { source_name: "MOM Singapore 2026" }, "if_sunday_then_monday"),
    {
      ...fixed(8, 9, "National Day", "public", "high", { source_name: "MOM Singapore 2026" }, "if_sunday_then_monday"),
      advice: { traveler: "Marina Bay festivities.", study: "Campus holidays.", corporate: "Public holiday; 'In Lieu' Monday follows for Sunday rest-day employees." }
    }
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
});
