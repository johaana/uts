/**
 * @fileOverview Authoritative Study Records.
 * Contains institutional milestones expanded to 2026-2027.
 * Verified against official Registrar and Registry publications.
 */
import { DateIntelligenceRecord } from '../types';

export const STUDY_INSTITUTIONAL_TIMING: Partial<DateIntelligenceRecord>[] = [
  // --- 1. HARVARD UNIVERSITY ---
  { 
    id: "STU_US_HARVARD_FALL_CLASSES", 
    name: "Fall Semester classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "HARVARD", name: "Harvard University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-02", 2027: "2027-09-01" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Harvard Kennedy School Registrar", source_url: "https://www.hks.harvard.edu/educational-programs/academic-calendars-policies/five-year-academic-calendar", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Primary academic session begins. Expect heavy administrative load.", affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_HARVARD_SPRING_CLASSES", 
    name: "Spring Semester classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "HARVARD", name: "Harvard University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Spring classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2027: "2027-01-25" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Harvard Kennedy School Registrar", source_url: "https://www.hks.harvard.edu/educational-programs/academic-calendars-policies/five-year-academic-calendar", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Spring term commencement.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 2. STANFORD UNIVERSITY ---
  { 
    id: "STU_US_STANFORD_FALL_QUARTER", 
    name: "Autumn Quarter begins", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "STANFORD", name: "Stanford University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Quarter begins", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-21", 2027: "2027-09-20" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Stanford Registrar", source_url: "https://registrar.stanford.edu/academic-calendar", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Instructional period starts.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 3. MIT ---
  { 
    id: "STU_US_MIT_FALL_REG", 
    name: "Fall Registration Day", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "MIT", name: "MIT", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall Registration", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-08", 2027: "2027-09-07" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "MIT Registrar Key Dates", source_url: "https://registrar.mit.edu/calendar/current-key-dates", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Critical administrative milestone for international students.", affected_operations: ["admin"], severity: "high" } 
  },
  { 
    id: "STU_US_MIT_FALL_CLASSES", 
    name: "First day of classes", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "MIT", name: "MIT", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-09", 2027: "2027-09-08" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "MIT Registrar", source_url: "https://registrar.mit.edu/calendar/current-key-dates", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Full academic session active.", affected_operations: ["admin"], severity: "medium" } 
  },
  { 
    id: "STU_US_MIT_SPRING_CLASSES", 
    name: "Spring classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "MIT", name: "MIT", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Spring classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2027: "2027-02-01" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "MIT Registrar", source_url: "https://registrar.mit.edu/calendar/current-key-dates", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Spring semester commencement.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 4. YALE UNIVERSITY ---
  { 
    id: "STU_US_YALE_FALL_START", 
    name: "Yale College Fall Classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "YALE", name: "Yale University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Fall classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-02", 2027: "2027-09-01" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Yale College Academic Calendar", source_url: "https://college.yale.edu/academics/academic-calendar", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Academic session starts.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 5. COLUMBIA UNIVERSITY ---
  { 
    id: "STU_US_COLUMBIA_SPRING_START", 
    name: "Spring classes begin", 
    category: "institutional", 
    jurisdiction: { country_code: "US", country_name: "United States", scope: "institutional" }, 
    institution: { id: "COLUMBIA", name: "Columbia University", country: "US", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Spring classes begin", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2027: "2027-01-19" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Columbia Registrar", source_url: "https://registrar.columbia.edu/content/academic-calendar", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Spring semester starts.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 6. OXFORD UNIVERSITY ---
  { 
    id: "STU_GB_OXFORD_MICHAELMAS", 
    name: "Full Term: Michaelmas", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "OXFORD", name: "University of Oxford", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Michaelmas Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-10-11", 2027: "2027-10-10" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Oxford University Term Dates", source_url: "https://www.ox.ac.uk/about/the-university/facts-and-figures/dates-of-term", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "8-week Full Term begins. High density campus activity.", affected_operations: ["arrival"], severity: "medium" } 
  },
  { 
    id: "STU_GB_OXFORD_HILARY", 
    name: "Full Term: Hilary", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "OXFORD", name: "University of Oxford", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Hilary Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2027: "2027-01-17" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Oxford University Term Dates", source_url: "https://www.ox.ac.uk/about/the-university/facts-and-figures/dates-of-term", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Winter session commences.", affected_operations: ["arrival"], severity: "medium" } 
  },

  // --- 7. UNIVERSITY OF CAMBRIDGE ---
  { 
    id: "STU_GB_CAMBRIDGE_MICHAELMAS", 
    name: "Michaelmas Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "CAMBRIDGE", name: "University of Cambridge", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Michaelmas Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-10-06", 2027: "2027-10-05" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Cambridge Term Dates", source_url: "https://www.cam.ac.uk/about-the-university/term-dates-and-calendars", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Academic year begins.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 8. UCL ---
  { 
    id: "STU_GB_UCL_TERM_1", 
    name: "First Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "UCL", name: "University College London", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "First Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-28", 2027: "2027-09-27" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "UCL Term Dates and Closures", source_url: "https://www.ucl.ac.uk/study/current-students/life-ucl/term-dates-and-closures", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Primary arrival and enrolment window.", affected_operations: ["arrival", "admin"], severity: "medium" } 
  },

  // --- 9. IMPERIAL COLLEGE LONDON ---
  { 
    id: "STU_GB_IMPERIAL_AUTUMN", 
    name: "Autumn Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "IMPERIAL", name: "Imperial College London", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-26", 2027: "2027-09-25" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "Imperial Registry Term Dates", source_url: "https://www.imperial.ac.uk/admin-services/registry/term-dates/", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Academic session starts.", affected_operations: ["admin"], severity: "medium" } 
  },

  // --- 10. LSE ---
  { 
    id: "STU_GB_LSE_AUTUMN", 
    name: "Autumn Term begins", 
    category: "institutional", 
    jurisdiction: { country_code: "GB", country_name: "United Kingdom", scope: "institutional" }, 
    institution: { id: "LSE", name: "London School of Economics", country: "GB", type: "UNIVERSITY" }, 
    purpose_relevance: ["study"], 
    temporal_kind: "recurring",
    rule_definition: { kind: "dated", name: "Autumn Term", type: "institutional", status: "confirmed", purpose_relevance: ["study"], dates: { 2026: "2026-09-28", 2027: "2027-09-27" } },
    state: "confirmed", confidence: "high", 
    evidence: { source_name: "LSE Term Dates", source_url: "https://info.lse.ac.uk/current-students/term-dates", last_checked: "2026-10-28", evidence_reviewed: true }, 
    consequences: { implication: "Instructional period commences.", affected_operations: ["admin"], severity: "medium" } 
  }
];
