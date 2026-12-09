import 'server-only';
/**
 * @fileOverview Authoritative Source Engine (Server-Only).
 * Implements Phase 6 Governance and Absolute Sandbox Data Isolation.
 */
import { adminDb } from '@/lib/server/admin';
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules } from './normalize';
import { expandRecurrence } from './engine';
import { isPubliclyVisible, dedupeByEvent } from './visibility';
import { SYNTHETIC_TEST_RECORDS } from './test-fixture';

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

  public async getStatus() {
    return { available: true, version: "v4.2.9" };
  }

  public getDiagnostics() {
    return { firestore_fetched: 0, accepted_overrides: 0, rejected_overrides: [] };
  }

  /**
   * Returns a purely synthetic dataset for sandbox environments.
   * NO production data leaks here.
   */
  private getSandboxBaseline(): DateIntelligenceRecord[] {
    return SYNTHETIC_TEST_RECORDS.map(r => ({
      ...r,
      description: `[SANDBOX TEST DATA] ${r.description || ''}`,
      consequences: {
        ...r.consequences,
        implication: `[TEST ONLY] ${r.consequences.implication}`
      }
    }));
  }

  private async getEffectiveRules(env: 'sandbox' | 'production' = 'production'): Promise<CanonicalRule[]> {
    // Sandbox uses ONLY synthetic test fixtures
    if (env === 'sandbox') {
      return SYNTHETIC_TEST_RECORDS as unknown as CanonicalRule[];
    }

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

  public async getRecords(env: 'sandbox' | 'production' = 'production'): Promise<DateIntelligenceRecord[]> {
    if (env === 'sandbox') return this.getSandboxBaseline();

    const rules = await this.getEffectiveRules('production');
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

  public async getCanonicalRules(options?: { includeTemplates?: boolean, env?: 'sandbox' | 'production' }): Promise<CanonicalRule[]> {
    const rules = await this.getEffectiveRules(options?.env || 'production');
    if (options?.includeTemplates) return rules;
    return rules.filter(r => isPubliclyVisible(r));
  }
}

export function getSource() {
  return AuthoritativeEngine.getInstance();
}

export function isSourced(r: any): boolean {
  return !!r.evidence?.source_name;
}
