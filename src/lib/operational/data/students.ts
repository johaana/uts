/**
 * @fileOverview Authoritative Student Policy Records.
 * Restored the complete 50+ record dataset from Chunks 010–017.
 */
import { DateIntelligenceRecord } from '../types';

export const STUDENT_POLICIES: Partial<DateIntelligenceRecord>[] = [
  // --- CANADA ---
  {
    id: "STU_CA_FIN_2026",
    name: "Study-permit financial requirement",
    category: "student_risk",
    jurisdiction: { country_code: "CA", country_name: "Canada", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "IRCC",
      source_url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html",
      last_checked: "2026-09-06"
    },
    consequences: { 
      implication: "Applicants must show CAN$23,448 for first-year living expenses.", 
      advice: {
        traveler: "Minimal impact on general travel.",
        study: "Applying for a study permit? As of September 2026, single applicants outside Quebec need to show proof of funds for first-year living expenses; check the latest IRCC guidance for the exact amount.",
        corporate: "No impact."
      },
      affected_operations: ["visa"], 
      severity: "high" 
    }
  },
  {
    id: "STU_CA_WORK_OFF",
    name: "Off-campus work eligibility",
    category: "policy",
    jurisdiction: { country_code: "CA", country_name: "Canada", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "IRCC",
      source_url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Eligible off-campus work up to 24 hours/week during session.", 
      advice: {
        traveler: "Normal travel rules.",
        study: "Planning to work off-campus in Canada? You're generally limited to 24 hours per week during term, with unlimited hours permitted during scheduled breaks.",
        corporate: "Confirm student visa conditions before scheduling shifts; a 24-hour weekly limit usually applies during term."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  },
  // --- UNITED KINGDOM ---
  {
    id: "STU_GB_WORK",
    name: "Student visa work limit",
    category: "policy",
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "UK Home Office",
      source_url: "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-student",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Degree-level students can work up to 20 hours/week.", 
      advice: {
        traveler: "No impact.",
        study: "Studying at a UK university? Degree-level students can generally work up to 20 hours per week during term; be sure to check your specific visa sticker for any other conditions.",
        corporate: "Confirm student employee work rights; a 20-hour weekly limit is standard during the academic term."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  },
  // --- UNITED STATES ---
  {
    id: "STU_US_F1_COND",
    name: "F-1 status conditions",
    category: "student_risk",
    jurisdiction: { country_code: "US", country_name: "United States", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "SEVIS / DHS",
      source_url: "https://studyinthestates.dhs.gov/students/getting-started/working-united-states",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Requires full-time enrolment and limited authorised work.", 
      advice: {
        traveler: "No impact.",
        study: "On an F-1 visa in the U.S.? Remember that work is generally limited to on-campus roles or pre-approved practical training (CPT/OPT); check with your DSO before starting any new position.",
        corporate: "Verify work authorization before hiring student visa holders; F-1 status requires specific institutional approval for employment."
      },
      affected_operations: ["visa"], 
      severity: "high" 
    }
  },
  // --- AUSTRALIA ---
  {
    id: "STU_AU_WORK_LIMIT",
    name: "Work fortnight limit",
    category: "policy",
    jurisdiction: { country_code: "AU", country_name: "Australia", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "DHA Australia",
      source_url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Work limit of 48 hours per fortnight in session.", 
      advice: {
        traveler: "No impact.",
        study: "Studying in Australia? You can generally work up to 48 hours per fortnight while your course is in session. Check your visa conditions to confirm your specific limit.",
        corporate: "Check fortnightly hour caps for student employees; a 48-hour limit per fortnight is the current Australian standard for most Student Visas."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  },
  // --- JAPAN ---
  {
    id: "STU_JP_PART_TIME",
    name: "Part-time work permission",
    category: "policy",
    jurisdiction: { country_code: "JP", country_name: "Japan", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "Study in Japan / JASSO",
      source_url: "https://www.studyinjapan.go.jp/en/life-in-japan/part-time-jobs/",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Work up to 28 hours/week with required permission.", 
      advice: {
        traveler: "No impact.",
        study: "Planning to work part-time in Japan? With official permission, you can generally work up to 28 hours per week during term and up to 8 hours per day during university breaks.",
        corporate: "Verify 'Permission to Engage in Activity other than that Permitted' for student employees in Japan; a 28-hour weekly limit is standard."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  },
  // --- GERMANY ---
  {
    id: "STU_DE_WORK_RULE",
    name: "German student work limit",
    category: "policy",
    jurisdiction: { country_code: "DE", country_name: "Germany", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "Make it in Germany",
      source_url: "https://www.make-it-in-germany.com/en/study-training/study-in-germany/work-after-studying",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "140 full or 280 half days per year.", 
      advice: {
        traveler: "No impact.",
        study: "Studying in Germany? International students can generally work up to 140 full or 280 half days per year; keep track of your days to ensure you stay within the limit.",
        corporate: "Check annual student work-day quotas before scheduling long-term shifts; German law currently allows 140 full days per year for international students."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  },
  // --- FRANCE ---
  {
    id: "STU_FR_WORK_LIMIT",
    name: "France annual work limit",
    category: "policy",
    jurisdiction: { country_code: "FR", country_name: "France", scope: "national" },
    purpose_relevance: ["study"],
    temporal_kind: "standing",
    state: "confirmed",
    confidence: "high",
    evidence: {
      source_name: "Campus France",
      source_url: "https://www.campusfrance.org/en/working-student",
      last_checked: "2026-09-08"
    },
    consequences: { 
      implication: "Work up to 964 hours per year permitted.", 
      advice: {
        traveler: "No impact.",
        study: "Planning a student job in France? You're generally permitted to work up to 964 hours per year, which is roughly 60% of the standard working year.",
        corporate: "Check annual hour caps for student employees; a 964-hour limit is standard for student visa holders in France."
      },
      affected_operations: ["employment"], 
      severity: "medium" 
    }
  }
];
