import { getCanonicalRules, validateProvenance, validateRequiredFields } from './normalize';
import { DATA_REGISTRY } from './data/registry';
import { ReconciliationReport } from './types';
import { getSource } from './source';

/**
 * Performs a deterministic reconciliation of all datasets.
 */
export function runReconciliation(): ReconciliationReport {
  const rules = getCanonicalRules();
  const engine = getSource();
  const diagnostics = engine.getDiagnostics();

  const report: ReconciliationReport['measured'] = {
    physical_raw_records: 0,
    accepted_records: rules.length,
    rejected_records: 0,
    duplicate_rule_ids: 0,
    records_missing_source_name: 0,
    records_missing_source_url: 0,
    invalid_evidence_records: 0,
    records_missing_required_fields: 0,
    jurisdictions_count: 0,
    total_canonical_rules: rules.length,
    dataset_breakdown: {}
  };

  const idMap = new Map<string, number>();
  rules.forEach(r => idMap.set(r.rule_id, (idMap.get(r.rule_id) || 0) + 1));
  idMap.forEach(count => { if (count > 1) report.duplicate_rule_ids += (count - 1); });

  const jurisdictions = new Set(rules.map(r => r.jurisdiction.country_code));
  report.jurisdictions_count = jurisdictions.size;

  const datasets = [
    { name: 'HOLIDAYS', data: Object.values(DATA_REGISTRY.HOLIDAYS).flat() },
    { name: 'REGIONAL_INTELLIGENCE', data: DATA_REGISTRY.REGIONAL_INTELLIGENCE },
    { name: 'STUDENT_INTEL_EXTRA', data: DATA_REGISTRY.STUDENT_INTEL_EXTRA },
    { name: 'STUDY_INSTITUTIONAL_TIMING', data: DATA_REGISTRY.STUDY_INSTITUTIONAL_TIMING },
    { name: 'CORPORATE_INTELLIGENCE', data: DATA_REGISTRY.CORPORATE_INTELLIGENCE },
    { name: 'CORPORATE_TRAVEL_INTEL', data: DATA_REGISTRY.CORPORATE_TRAVEL_INTELLIGENCE_DATA },
    { name: 'BANKING', data: DATA_REGISTRY.BANKING_INTELLIGENCE_DATA },
    { name: 'MARKETS', data: DATA_REGISTRY.CORPORATE_MARKET_DEPTH_ADDITIONS },
    { name: 'CUSTOMS', data: DATA_REGISTRY.CUSTOMS_INTELLIGENCE_DATA },
    { name: 'STUDENT_RISK', data: DATA_REGISTRY.STUDENT_RISK_DATA },
    { name: 'GLOBAL_EXPANSION', data: DATA_REGISTRY.OPERATIONAL_GLOBAL_EXPANSION }
  ];

  datasets.forEach(set => {
    const raw = set.data?.length || 0;
    const accepted = rules.filter(r => r.source_dataset === set.name);
    const rejected: string[] = [];

    set.data?.forEach((item: any) => {
      const id = item.id || item.name || "UNNAMED";
      const req = validateRequiredFields(item);
      if (!req.valid) {
        report.records_missing_required_fields++;
        rejected.push(`${id}: ${req.issues.join(', ')}`);
      }
    });

    report.physical_raw_records += raw;
    report.dataset_breakdown[set.name] = {
      raw,
      accepted: accepted.length,
      rejected: rejected.length,
      reasons: rejected.sort()
    };
  });

  report.rejected_records = Object.values(report.dataset_breakdown).reduce((a, b) => a + b.rejected, 0);

  rules.forEach(r => {
    if (!r.evidence.source_name) report.records_missing_source_name++;
    if (!r.evidence.source_url) report.records_missing_source_url++;
    if (!validateProvenance(r.evidence).valid) report.invalid_evidence_records++;
  });

  return {
    timestamp: "RECONCILIATION_REPORT_STABLE",
    measured: {
      ...report,
      firestore_records_fetched: diagnostics.firestore_fetched,
      accepted_overrides: diagnostics.accepted_overrides,
      rejected_overrides_count: diagnostics.rejected_overrides.length,
    }
  } as any;
}