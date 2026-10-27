/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * Logic: Merges vetted governance overrides with the registry baseline.
 */
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules, validateCanonicalRule } from './normalize';
import { expandRecurrence } from './engine';
import { isServable, dedupeByEvent, isSourced } from './visibility';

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
        if (baseline.jurisdiction.country_code !== override.jurisdiction.country_code) {
          this.syncDiagnostics.rejected_overrides.push(`ID ${override.rule_id}: jurisdiction conflict`);
          return;
        }
      }

      merged.set(override.rule_id, override);
      this.syncDiagnostics.accepted_overrides++;
    });

    this.rules = merged.size > 0 ? Array.from(merged.values()) : this.rules;
  }

  async getCanonicalRules(options?: { includeTemplates?: boolean }): Promise<CanonicalRule[]> {
    // Policy: Only records with a verified source are active on the platform
    if (options?.includeTemplates) return this.rules;
    return this.rules.filter(r => isServable(r) && isSourced(r));
  }

  /**
   * Materializes rules into specific date instances for the UI and API.
   */
  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const currentYear = new Date().getFullYear();
    const horizon = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2];
    
    // Active Policy: Only show sourced records
    const activeRules = this.rules.filter(r => isServable(r) && isSourced(r));

    activeRules.forEach(rule => {
      if ((rule.temporal_kind === 'recurring' || rule.temporal_kind === 'dated') && rule.rule_definition) {
        horizon.forEach(y => {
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
      } else if (rule.temporal_kind === 'standing') {
        // Materialize standing policy at today's date for index visibility
        const today = new Date().toISOString().split('T')[0];
        instances.push({
            ...rule,
            id: `${rule.rule_id}__STANDING`,
            date: today
        } as DateIntelligenceRecord);
      }
    });

    return dedupeByEvent(instances).sort((a, b) => a.date.localeCompare(b.date));
  }

  getDiagnostics() {
    return { ...this.syncDiagnostics };
  }

  async getStatus() {
    return { available: true, version: "4.3.0-trust-repair" };
  }
}

const engine = new AuthoritativeEngine();

export function getSource() {
  return engine;
}
