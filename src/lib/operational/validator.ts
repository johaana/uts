/**
 * @fileOverview Authoritative Data Integrity Gate.
 * Enforces record-level reconciliation standards.
 */
import { DateIntelligenceRecord } from './types';

export function validateRecord(record: DateIntelligenceRecord): { valid: boolean; error?: string } {
  if (!record.id || !record.date || !record.jurisdiction?.country_code) {
    return { valid: boolean; error: "Missing core identity fields (id, date, country_code)." };
  }

  // Allow 'listed' or 'unsourced' records (regional signals) to pass without source_name
  const isExempt = record.confidence === 'unsourced' || record.confidence === 'listed' || record.jurisdiction.scope === 'regional' || record.category === 'institutional';
  if (!isExempt && !record.evidence?.source_name) {
    return { valid: false, error: `Missing source name on verified record (${record.id}).` };
  }

  return { valid: true };
}

export function validateCanonicalIndex(records: DateIntelligenceRecord[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // 1. Threshold checks (Sanity)
  // Measurements for Corpus A (Holidays + Policies)
  if (records.length < 900) {
    errors.push(`Record count critical failure: Found only ${records.length} records. Check data registry expansion.`);
  }

  const countries = new Set(records.map(r => r.jurisdiction?.country_code).filter(Boolean));
  if (countries.size < 5) {
    errors.push(`Jurisdiction critical failure: Found only ${countries.size} countries. Minimum required for baseline sync is 5.`);
  }

  // 2. Individual record validation
  records.forEach(r => {
    const v = validateRecord(r);
    if (!v.valid) {
      errors.push(`Record ${r.id} failed validation: ${v.error}`);
    }
  });

  return { valid: errors.length === 0, errors };
}
