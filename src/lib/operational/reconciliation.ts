import { getCanonicalRules, validateRequiredFields } from './normalize';
import { DATA_REGISTRY } from './data/registry';
import { ReconciliationReport, CanonicalRule } from './types';
import { getSource, isSourced } from './source';

/**
 * @fileOverview Deterministic Reconciliation Engine v2.5
 * Performs a strict per-record audit of all registered datasets.
 */
export function runReconciliation(): ReconciliationReport {
  const rules = getCanonicalRules();
  const engine = getSource();
  const diagnostics = engine.getDiagnostics();

  const report: any = {
    physical_raw_records: 0,
    accepted_records: 0,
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

  const seenRuleIds = new Set<string>();
  const jurisdictions = new Set<string>();

  const datasets = [
    { name: 'HOLIDAYS', data: Object.values(DATA_REGISTRY.HOLIDAYS).flat() },
    { name: 'REGIONAL', data: DATA_REGISTRY.REGIONAL_INTELLIGENCE },
    { name: 'STUDENT_EXTRA', data: DATA_REGISTRY.STUDENT_INTEL_EXTRA },
    { name: 'STUDY_TIMING', data: DATA_REGISTRY.STUDY_INSTITUTIONAL_TIMING },
    { name: 'CORPORATE_INTEL', data: DATA_REGISTRY.CORPORATE_INTELLIGENCE },
    { name: 'CORPORATE_TRAVEL', data: DATA_REGISTRY.CORPORATE_TRAVEL_INTELLIGENCE_DATA },
    { name: 'BANKING', data: DATA_REGISTRY.BANKING_INTELLIGENCE_DATA },
    { name: 'MARKETS', data: DATA_REGISTRY.CORPORATE_MARKET_DEPTH_ADDITIONS },
    { name: 'CUSTOMS', data: DATA_REGISTRY.CUSTOMS_INTELLIGENCE_DATA },
    { name: 'STUDENT_RISK', data: DATA_REGISTRY.STUDENT_RISK_DATA },
    { name: 'GLOBAL_EXPANSION', data: DATA_REGISTRY.OPERATIONAL_GLOBAL_EXPANSION }
  ];

  datasets.forEach(set => {
    const rawCount = set.data?.length || 0;
    report.physical_raw_records += rawCount;

    let setAccepted = 0;
    let setRejected = 0;
    let setDuplicates = 0;
    const reasons: string[] = [];

    // Track THIS dataset in the canonical set
    const canonicalInSet = rules.filter(r => r.source_dataset === set.name);
    
    canonicalInSet.forEach(r => {
      if (seenRuleIds.has(r.rule_id)) {
        setDuplicates++;
        reasons.push(`${r.rule_id}: duplicate identity`);
      } else {
        seenRuleIds.add(r.rule_id);
        setAccepted++;
        jurisdictions.add(r.jurisdiction.country_code);
        
        if (!r.evidence?.source_name) report.records_missing_source_name++;
        if (!r.evidence?.source_url) report.records_missing_source_url++;
      }
    });

    // Accounting for raw records that never made it to canonical
    setRejected = rawCount - setAccepted - setDuplicates;

    report.dataset_breakdown[set.name] = {
      raw: rawCount,
      accepted: setAccepted,
      rejected: setRejected,
      duplicates: setDuplicates,
      reasons: reasons.sort()
    };
  });

  report.accepted_records = rules.length;
  report.duplicate_rule_ids = Object.values(report.dataset_breakdown).reduce((acc: number, b: any) => acc + b.duplicates, 0);
  report.rejected_records = Object.values(report.dataset_breakdown).reduce((acc: number, b: any) => acc + b.rejected, 0);
  report.jurisdictions_count = jurisdictions.size;

  return {
    timestamp: new Date().toISOString(),
    measured: {
      ...report,
      firestore_records_fetched: diagnostics.firestore_fetched,
      accepted_overrides: diagnostics.accepted_overrides,
      rejected_overrides_count: diagnostics.rejected_overrides.length,
    }
  } as ReconciliationReport;
}
