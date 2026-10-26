/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * PHASE 4: Provides expanded records for UI components while maintaining 
 * the governed Firestore layer as the production source of truth.
 */
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules, validateCanonicalRule } from './normalize';
import { expandRecurrence } from './engine';
import { isServable, dedupeByEvent } from './visibility';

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

    this.rules = merged.size > 0 ? Array.from(merged.values()) : this.rules;
  }

  async getCanonicalRules(options?: { includeTemplates?: boolean }): Promise<CanonicalRule[]> {
    if (options?.includeTemplates) return this.rules;
    return this.rules.filter(isServable);
  }

  /**
   * Materializes rules into specific date instances for the UI and API.
   */
  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const years = [2025, 2026, 2027, 2028];
    const servableRules = this.rules.filter(isServable);

    servableRules.forEach(rule => {
      if ((rule.temporal_kind === 'recurring' || rule.temporal_kind === 'dated') && rule.rule_definition) {
        years.forEach(y => {
          const occurrences = expandRecurrence(rule.rule_definition!, y);
          occurrences.forEach(occ => {
            const baseId = `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.date}`;
            instances.push({ 
              ...rule, 
              id: occ.kind === 'observed' ? `${baseId}_OBS` : baseId,
              date: occ.date,
              is_observed: occ.kind === 'observed',
              nominal_date: occ.nominal,
              observed_of: occ.kind === 'observed' ? `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.nominal}` : undefined
            } as DateIntelligenceRecord);
          });
        });
      } else if (rule.date) {
        instances.push({ 
          ...rule, 
          id: `${rule.rule_id}__${rule.jurisdiction.country_code}__${rule.date}`,
          date: rule.date 
        } as DateIntelligenceRecord);
      }
    });

    return dedupeByEvent(instances).sort((a, b) => a.date.localeCompare(b.date));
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
