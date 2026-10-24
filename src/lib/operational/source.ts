/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * PHASE 4: Provides expanded records for UI components while maintaining 
 * the governed Firestore layer as the production source of truth.
 * Removed 'use client' to support server-side execution in API routes.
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
   */
  async syncFromGovernance(publishedRecords: any[]) {
    this.syncDiagnostics.firestore_fetched = publishedRecords.length;
    const merged = new Map<string, CanonicalRule>();
    
    this.rules.forEach(r => merged.set(r.rule_id, r));

    publishedRecords.forEach(raw => {
      const result = validateCanonicalRule(raw);
      if (!result.valid) {
        this.syncDiagnostics.rejected_overrides.push(`ID ${raw.rule_id || 'UNKNOWN'}: malformed schema (${result.issues.join(', ')})`);
        return;
      }

      const override = result.value!;
      const baseline = merged.get(override.rule_id);

      if (baseline) {
        if (baseline.jurisdiction.country_code !== override.jurisdiction.country_code || 
            baseline.temporal_kind !== override.temporal_kind) {
          this.syncDiagnostics.rejected_overrides.push(`ID ${override.rule_id}: identity conflict`);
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

  /**
   * Materializes rules into specific date instances for the UI and API.
   * Logic: flatMap ensures each occurrence (nominal/observed) is a distinct record.
   */
  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const years = [2025, 2026, 2027, 2028];
    const servableRules = this.rules.filter(isServable);

    servableRules.forEach(rule => {
      if (rule.temporal_kind === 'recurring' && rule.rule_definition) {
        years.forEach(y => {
          const occurrences = expandRecurrence(rule.rule_definition!, y);
          occurrences.forEach(occ => {
            instances.push({ 
              ...rule, 
              id: `${rule.rule_id}__${occ.date}${occ.kind === 'observed' ? '_OBS' : ''}`,
              date: occ.date,
              is_observed: occ.kind === 'observed',
              nominal_date: occ.nominal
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

    return instances.sort((a, b) => a.date.localeCompare(b.date));
  }

  getDiagnostics() {
    return { ...this.syncDiagnostics };
  }

  async getStatus() {
    return { available: true, version: "4.2.3-stable-aggregator" };
  }
}

const engine = new AuthoritativeEngine();

export function getSource() {
  return engine;
}
