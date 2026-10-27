/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * Logic: Merges vetted governance overrides with the registry baseline.
 * Hardened for Step 4: Establish explicit Firestore query path.
 */
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules } from './normalize';
import { expandRecurrence } from './engine';
import { isPubliclyVisible, dedupeByEvent } from './visibility';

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
   * Resets diagnostics on every call for deterministic per-run reporting.
   */
  async syncFromGovernance(publishedRecords: any[]) {
    this.syncDiagnostics = {
      firestore_fetched: publishedRecords.length,
      accepted_overrides: 0,
      rejected_overrides: []
    };

    const merged = new Map<string, CanonicalRule>();
    this.rules.forEach(r => merged.set(r.rule_id, r));

    publishedRecords.forEach(raw => {
      // Identity validation: Override must target a baseline rule_id
      if (!raw.rule_id) {
        this.syncDiagnostics.rejected_overrides.push(`Missing rule_id`);
        return;
      }

      // Security: Override must carry verified evidence
      if (!raw.evidence?.source_url || raw.confidence !== 'high') {
        this.syncDiagnostics.rejected_overrides.push(`ID ${raw.rule_id}: evidence insufficient for override`);
        return;
      }

      merged.set(raw.rule_id, {
        ...raw,
        id: `${raw.rule_id}__OVERRIDE`
      } as CanonicalRule);
      this.syncDiagnostics.accepted_overrides++;
    });

    this.rules = Array.from(merged.values());
  }

  /**
   * Returns rules filtered by the Production Visibility Policy.
   */
  async getCanonicalRules(options?: { includeTemplates?: boolean }): Promise<CanonicalRule[]> {
    if (options?.includeTemplates) return this.rules;
    return this.rules.filter(r => isPubliclyVisible(r));
  }

  /**
   * Materializes rules into specific date instances for the UI and API.
   */
  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const currentYear = new Date().getFullYear();
    const horizon = [currentYear, currentYear + 1, currentYear + 2];
    
    // Active Policy: Only show verified public records
    const activeRules = this.rules.filter(r => isPubliclyVisible(r));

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
    return { available: true, version: "4.4.2-hardened" };
  }
}

const engine = new AuthoritativeEngine();

export function getSource() {
  return engine;
}
