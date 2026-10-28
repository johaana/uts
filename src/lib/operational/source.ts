import 'server-only';
/**
 * @fileOverview Authoritative Source Engine (Server-Only).
 * Implements Phase 6 Governance Bridge with Live Firestore Overrides.
 */
import { adminDb } from '@/lib/server/admin';
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules } from './normalize';
import { expandRecurrence } from './engine';
import { isPubliclyVisible, dedupeByEvent, isVerified } from './visibility';

class AuthoritativeEngine {
  private static instance: AuthoritativeEngine;
  private baseline: CanonicalRule[] = [];
  private lastSync: number = 0;
  private cacheTTL = 60 * 1000; // 1 minute consistency window

  private constructor() {
    this.baseline = getCanonicalRules();
  }

  public static getInstance(): AuthoritativeEngine {
    if (!AuthoritativeEngine.instance) {
      AuthoritativeEngine.instance = new AuthoritativeEngine();
    }
    return AuthoritativeEngine.instance;
  }

  /**
   * Resolves the effective rule set by merging Firestore overrides into the baseline.
   */
  private async getEffectiveRules(): Promise<CanonicalRule[]> {
    if (!adminDb) return this.baseline;

    // Fetch published overrides from Firestore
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

        // Validation: Only overrides with High Confidence and Reviewed evidence are accepted
        if (override.confidence !== 'high' || override.evidence?.evidence_reviewed !== true) {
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
    const currentYear = 2026; // Fixed for prototype
    const horizon = [currentYear, currentYear + 1];

    const activeRules = rules.filter(r => isPubliclyVisible(r));

    activeRules.forEach(rule => {
      if ((rule.temporal_kind === 'recurring' || rule.temporal_kind === 'dated') && rule.rule_definition) {
        horizon.forEach(y => {
          const occurrences = expandRecurrence(rule.rule_definition!, y);
          occurrences.forEach(occ => {
            const baseId = `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.date}`;
            
            // Uncertainty Logic: If record is not verified, update advice
            const instance = { 
              ...rule, 
              id: occ.kind === 'observed' ? `${baseId}_OBS` : baseId,
              date: occ.date,
              is_observed: occ.kind === 'observed',
              nominal_date: occ.nominal,
              observed_of: occ.kind === 'observed' ? `${rule.rule_id}__${rule.jurisdiction.country_code}__${occ.nominal}` : undefined
            } as DateIntelligenceRecord;

            if (!isVerified(rule)) {
              instance.consequences.implication = "Awaiting verification — this event is not yet confirmed for the selected date.";
              instance.confidence = "unverified";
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
