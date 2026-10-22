'use client';
/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * PHASE 4: Provides expanded records for UI components while maintaining 
 * the governed Firestore layer as the production source of truth.
 */
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules, validateCanonicalRule } from './normalize';
import { expandRecurrence } from './engine';
import { isServable } from './visibility';

class AuthoritativeEngine {
  private rules: CanonicalRule[] = [];
  private syncDiagnostics = {
    firestore_fetched: 0,
    accepted_overrides: 0,
    rejected_overrides: [] as string[]
  };

  constructor() {
    this.rules = getCanonicalRules();
  }

  /**
   * Merges published Firestore records into the canonical baseline.
   * Enforces identity locking (Rule ID + Country + Temporal Kind must match).
   */
  async syncFromGovernance(publishedRecords: any[]) {
    this.syncDiagnostics.firestore_fetched = publishedRecords.length;
    const merged = new Map<string, CanonicalRule>();
    
    // 1. Seed with baseline
    this.rules.forEach(r => merged.set(r.rule_id, r));

    // 2. Apply Overrides
    publishedRecords.forEach(raw => {
      const result = validateCanonicalRule(raw);
      if (!result.valid) {
        this.syncDiagnostics.rejected_overrides.push(`ID ${raw.rule_id || 'UNKNOWN'}: malformed schema (${result.issues.join(', ')})`);
        return;
      }

      const override = result.value!;
      const baseline = merged.get(override.rule_id);

      if (baseline) {
        // Identity Integrity Gate: Check for Country/Temporal mismatch
        const countryMismatch = baseline.jurisdiction.country_code !== override.jurisdiction.country_code;
        const temporalMismatch = baseline.temporal_kind !== override.temporal_kind;

        if (countryMismatch || temporalMismatch) {
          this.syncDiagnostics.rejected_overrides.push(`ID ${override.rule_id}: identity conflict (Baseline: ${baseline.jurisdiction.country_code}/${baseline.temporal_kind}, Override: ${override.jurisdiction.country_code}/${override.temporal_kind})`);
          return;
        }
      }

      merged.set(override.rule_id, override);
      this.syncDiagnostics.accepted_overrides++;
    });

    this.rules = Array.from(merged.values());
  }

  async getCanonicalRules(options?: { includeTemplates?: boolean }): Promise<CanonicalRule[]> {
    if (options?.includeTemplates) return this.rules;
    return this.rules.filter(isServable);
  }

  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const years = [2026, 2027, 2028, 2029];
    
    // Public outputs only get verified data
    const servableRules = this.rules.filter(isServable);

    servableRules.forEach(rule => {
      if (rule.temporal_kind === 'recurring' && rule.rule_definition) {
        years.forEach(y => {
          const results = expandRecurrence(rule.rule_definition!, y);
          results.forEach(res => {
            instances.push({ 
              ...rule, 
              id: `${rule.rule_id}__${res.date}${res.kind === 'observed' ? '_OBS' : ''}`,
              date: res.date,
              is_observed: res.kind === 'observed',
              nominal_date: res.nominal
            } as DateIntelligenceRecord);
          });
        });
      } else if (rule.date) {
        instances.push({ 
          ...rule, 
          id: `${rule.rule_id}__${rule.date}`,
          date: rule.date 
        } as DateIntelligenceRecord);
      }
    });

    return instances.sort((a, b) => (String(a.date || '')).localeCompare(String(b.date || '')));
  }

  getDiagnostics() {
    return { ...this.syncDiagnostics };
  }

  async getStatus() {
    return { available: true, version: "4.2.2-stable-aggregator" };
  }
}

const engine = new AuthoritativeEngine();

export function getSource() {
  return engine;
}
