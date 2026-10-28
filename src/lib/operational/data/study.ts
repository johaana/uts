
/**
 * @fileOverview Authoritative Study Records.
 * Contains institutional milestones expanded to 2026-2028.
 */
import { DateIntelligenceRecord } from '../types';

export const STUDY_INSTITUTIONAL_TIMING: Partial<DateIntelligenceRecord>[] = [
  // --- UK TOP 5 ---
  { 
    id: "STU_GB_OXFORD_MICHAELMAS", 
    name: "Michaelmas Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "OXFORD", name: "University of Oxford", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Michaelmas Term begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-10-11", 2027: "2027-10-10" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Oxford University Dates", source_url: "https://www.ox.ac.uk/about/facts-and-figures/dates-of-term", last_checked: "2026-09-08" }, 
    consequences: { implication: "Primary academic session begins. High density arrival and registration window.", advice: { traveler: "Minimal impact.", study: "Academic session starts; expect high wait times for admin services.", corporate: "Normal operations." }, affected_operations: ["arrival"], severity: "medium" } 
  },
  { 
    id: "STU_GB_CAMBRIDGE_MICHAELMAS", 
    name: "Michaelmas Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "CAMBRIDGE", name: "University of Cambridge", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Michaelmas Term begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-10-06", 2027: "2027-10-05" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Cambridge Term Dates", source_url: "https://www.cam.ac.uk/about-the-university/term-dates-and-calendars", last_checked: "2026-09-08" }, 
    consequences: { implication: "Academic session begins.", advice: { traveler: "No impact.", study: "Term starts; campus administration at peak load.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_GB_UCL_TERM", 
    name: "Autumn Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "UCL", name: "University College London", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Term begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-28", 2027: "2027-09-27" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "UCL Term Dates", source_url: "https://www.ucl.ac.uk/study/current-students/life-ucl/term-dates-and-closures", last_checked: "2026-09-08" }, 
    consequences: { implication: "Academic session starts; high density arrival window.", advice: { traveler: "High arrival density at major London airports.", study: "Academic session starts; expect long wait times for in-person registration and support services.", corporate: "Normal operations." }, affected_operations: ["arrival", "admin"], severity: "medium" } 
  },
  { 
    id: "STU_GB_IMPERIAL_TERM", 
    name: "Autumn Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "IMPERIAL", name: "Imperial College London", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Term begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-10-03", 2027: "2027-10-02" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Imperial Term Dates", source_url: "https://www.imperial.ac.uk/admin-services/registry/term-dates/", last_checked: "2026-09-08" }, 
    consequences: { implication: "New academic year commences.", advice: { traveler: "No impact.", study: "Registration window open.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_GB_LSE_TERM", 
    name: "Autumn Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "LSE", name: "London School of Economics", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Term begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-28", 2027: "2027-09-27" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "LSE Term Dates", source_url: "https://www.lse.ac.uk/school-period-dates", last_checked: "2026-09-08" }, 
    consequences: { implication: "Autumn term starts.", advice: { traveler: "No impact.", study: "Admissions and orientation active.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },

  // --- US TOP 5 ---
  { 
    id: "STU_US_HARVARD_FALL", 
    name: "Fall Semester classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "HARVARD", name: "Harvard University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-02", 2027: "2027-09-01" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Harvard Academic Calendar", source_url: "https://registrar.fas.harvard.edu/academic-calendar", last_checked: "2026-09-08" }, 
    consequences: { implication: "Academic session starts.", advice: { traveler: "No impact.", study: "Classes begin; administration at peak capacity.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_STANFORD_FALL", 
    name: "Autumn Quarter begins", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "STANFORD", name: "Stanford University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Quarter begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-21", 2027: "2027-09-20" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Stanford Academic Calendar", source_url: "https://registrar.stanford.edu/academic-calendar", last_checked: "2026-09-08" }, 
    consequences: { implication: "Quarter starts; move-in complete.", advice: { traveler: "No impact.", study: "Academic session begins.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_MIT_FALL", 
    name: "Fall Semester begins", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "MIT", name: "MIT", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall Semester begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-08", 2027: "2027-09-07" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "MIT Academic Calendar", source_url: "https://registrar.mit.edu/academic-calendar", last_checked: "2026-09-08" }, 
    consequences: { implication: "Instruction begins.", advice: { traveler: "No impact.", study: "Term starts.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_YALE_FALL", 
    name: "Fall Semester begins", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "YALE", name: "Yale University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall Semester begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-02", 2027: "2027-09-01" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Yale Academic Calendar", source_url: "https://registrar.yale.edu/academic-calendars", last_checked: "2026-09-08" }, 
    consequences: { implication: "Classes start.", advice: { traveler: "No impact.", study: "Academic session starts.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_COLUMBIA_FALL", 
    name: "Fall Semester begins", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "COLUMBIA", name: "Columbia University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall Semester begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-08", 2027: "2027-09-07" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Columbia Academic Calendar", source_url: "https://registrar.columbia.edu/content/academic-calendar", last_checked: "2026-09-08" }, 
    consequences: { implication: "Term begins.", advice: { traveler: "No impact.", study: "Academic session starts.", corporate: "Normal operations." }, affected_operations: ["admin"], severity: "medium" } 
  },

  { 
    id: "STU_AU_UMELB_EXAMS", 
    name: "Semester 2 exams start", 
    category: "institutional", 
    jurisdiction: { country_code: "AU", country_name: "Australia", scope: "institutional" }, 
    institution: { id: "UMELB", name: "University of Melbourne", country: "AU", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: {
      kind: "dated",
      name: "Semester 2 exams start",
      type: "institutional",
      status: "confirmed",
      purpose_relevance: ["study"],
      dates: { 2026: "2026-11-02", 2027: "2027-11-01", 2028: "2028-11-06" }
    },
    state: "confirmed", 
    confidence: "high", 
    evidence: { source_name: "Uni Melb Key Dates", source_url: "https://students.unimelb.edu.au/course-admin/key-dates", last_checked: "2026-09-08" }, 
    consequences: { implication: "Examination period begins; reduced campus service availability.", advice: { traveler: "Minimal impact on general travel.", study: "Examination period begins; admissions and administrative services are limited. Campus facilities are at peak usage.", corporate: "Normal operations." }, affected_operations: ["exams", "admin"], severity: "medium" } 
  }
];

