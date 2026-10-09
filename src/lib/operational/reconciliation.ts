import { getCanonicalRules, validateProvenance } from './normalize';
import { DATA_REGISTRY } from './data/registry';

export interface ReconciliationReport {
  timestamp: string;
  measured: {
    physical_holiday_records: number;
    runtime_holiday_rules: number;
    student_policy: number;
    student_risk: number;
    regional: number;
    study: number;
    business: number;
    corporate_travel: number;
    customs: number;
    banking: number;
    markets: number;
    global_expansion: number;
    total_runtime_rules: number;
    unique_ids: number;
    duplicate_ids: number;
    jurisdictions: number;
    records_missing_source_name: number;
    records_missing_source_url: number;
    invalid_evidence_records: number;
  };
}

export function runReconciliation(): ReconciliationReport {
  const rules = getCanonicalRules();
  
  const evidenceMetrics = rules.reduce((acc, r) => {
    if (!r.evidence.source_name) acc.missing_name++;
    if (!r.evidence.source_url) acc.missing_url++;
    if (!validateProvenance(r.evidence).valid) acc.invalid++;
    return acc;
  }, { missing_name: 0, missing_url: 0, invalid: 0 });

  const measured = {
    physical_holiday_records: Object.values(DATA_REGISTRY.HOLIDAYS).reduce((acc, curr) => acc + curr.length, 0),
    runtime_holiday_rules: rules.filter(r => r.source_dataset === 'HOLIDAYS').length,
    student_policy: rules.filter(r => r.source_dataset === 'STUDENT_INTEL_EXTRA').length,
    student_risk: rules.filter(r => r.source_dataset === 'STUDENT_RISK').length,
    regional: rules.filter(r => r.source_dataset === 'REGIONAL_INTELLIGENCE').length,
    study: rules.filter(r => r.source_dataset === 'STUDY_INSTITUTIONAL_TIMING').length,
    business: rules.filter(r => r.source_dataset === 'CORPORATE_INTELLIGENCE').length,
    corporate_travel: rules.filter(r => r.source_dataset === 'CORPORATE_TRAVEL_INTEL').length,
    customs: rules.filter(r => r.source_dataset === 'CUSTOMS').length,
    banking: rules.filter(r => r.source_dataset === 'BANKING').length,
    markets: rules.filter(r => r.source_dataset === 'MARKETS').length,
    global_expansion: rules.filter(r => r.source_dataset === 'GLOBAL_EXPANSION').length,
    total_runtime_rules: rules.length,
    unique_ids: new Set(rules.map(r => r.id)).size,
    duplicate_ids: rules.length - new Set(rules.map(r => r.id)).size,
    jurisdictions: new Set(rules.map(r => r.jurisdiction.country_code)).size,
    records_missing_source_name: evidenceMetrics.missing_name,
    records_missing_source_url: evidenceMetrics.missing_url,
    invalid_evidence_records: evidenceMetrics.invalid
  };

  return {
    timestamp: new Date().toISOString(),
    measured
  };
}
