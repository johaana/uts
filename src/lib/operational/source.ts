import 'server-only';
/**
 * @fileOverview Authoritative Source Engine (Server-Only).
 * Implements Phase 6 Governance Bridge with Live Firestore Overrides.
 */
import { adminDb } from '@/lib/server/admin';
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules } from './normalize';
import { expandRecurrence } from './engine';
import { isPubliclyVisible, dedupeByEvent } from './visibility';

class AuthoritativeEngine {
  private static instance: AuthoritativeEngine;
  private baseline: CanonicalRule[] = [];

  private constructor() {
    this.baseline = getCanonicalRules();
  }

  public static getInstance(): AuthoritativeEngine {
    if (!AuthoritativeEngine.instance) {
      AuthoritativeEngine.instance = new AuthoritativeEngine();
    }
    return AuthoritativeEngine.instance;
  }

  /** Returns engine availability status. */
  public async getStatus() {
    return { available: true, version: "v4.2.8" };
  }

  /** Returns sync diagnostics for reconciliation. */
  public getDiagnostics() {
    return {
      firestore_fetched: 0,
      accepted_overrides: 0,
      rejected_overrides: []
    };
  }

  /**
   * Resolves the effective rule set by merging Firestore overrides into the baseline.
   */
  private async getEffectiveRules(): Promise<CanonicalRule[]> {
    if (!adminDb) return this.baseline;

    try {
      const snap = await adminDb.collection('intelligence_records')
        .where('status', '==', 'published')
        .get();

      if (snap.empty) return this.baseline;

      const merged = new Map<string, CanonicalRule>();
      this.baseline.forEach(r => merged.set(r.rule_id, r));

      snap.docs.forEach(doc => {
        const override = doc.data() as Partial<CanonicalRule>;
        if (!override.rule_id) return;

        // Validation: Overrides require High Confidence OR explicit Awaiting Verification state
        if (override.confidence !== 'high' && override.state !== 'awaiting_verification') {
          return; 
        }

        const existing = merged.get(override.rule_id);
        merged.set(override.rule_id, {
          ...(existing || {}),
          ...override,
          id: `${override.rule_id}__OVERRIDE`
        } as CanonicalRule);
      });

      return Array.from(merged.values());
    } catch (e) {
      console.error('GOVERNANCE_FETCH_FAILURE:', e);
      return this.baseline;
    }
  }

  /**
   * Public interface for materialized records.
   */
  public async getRecords(): Promise<DateIntelligenceRecord[]> {
    const rules = await this.getEffectiveRules();
    const instances: DateIntelligenceRecord[] = [];
    const currentYear = 2026; 
    const horizon = [currentYear, currentYear + 1];

    const activeRules = rules.filter(r => isPubliclyVisible(r));

    activeRules.forEach(rule => {
      if ((rule.temporal_kind === 'recurring' || rule.temporal_kind === 'dated') && rule.rule_definition) {
        horizon.forEach(y => {
          const occurrences = expandRecurrence(rule.rule_definition!, y);
          occurrences.forEach(occ => {
            const baseId = `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.date}`;
            
            const instance = { 
              ...rule, 
              id: occ.kind === 'observed' ? `${baseId}_OBS` : baseId,
              date: occ.date,
              is_observed: occ.kind === 'observed',
              nominal_date: occ.nominal,
              observed_of: occ.kind === 'observed' ? `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.nominal}` : undefined
            } as DateIntelligenceRecord;

            if (rule.confidence === 'unverified') {
              instance.consequences.implication = `[Awaiting Verification] ${instance.consequences.implication || 'This event is expected but not yet confirmed for this date.'}`;
            }

            instances.push(instance);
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

  public async getCanonicalRules(options?: { includeTemplates?: boolean }): Promise<CanonicalRule[]> {
    const rules = await this.getEffectiveRules();
    if (options?.includeTemplates) return rules;
    return rules.filter(r => isPubliclyVisible(r));
  }
}

export function getSource() {
  return AuthoritativeEngine.getInstance();
}

/** Verification logic for sync reconciler. */
export function isSourced(r: any): boolean {
  return !!r.evidence?.source_name;
}
