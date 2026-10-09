'use client';
/**
 * @fileOverview Authoritative Source Aggregator.
 * 
 * PHASE 4: Provides expanded records for UI components while maintaining 
 * the governed Firestore layer as the production source of truth.
 * 
 * STRATEGY: Static-First Resiliency. The engine initializes with the verified 
 * code baseline immediately.
 */
import { CanonicalRule, DateIntelligenceRecord } from './types';
import { getCanonicalRules } from './normalize';
import { expandRecurrence } from './engine';

class AuthoritativeEngine {
  private rules: CanonicalRule[] = [];
  private expanded: DateIntelligenceRecord[] = [];

  constructor() {
    // Synchronously load the verified patterns from the code baseline
    // This guarantees the UI is NEVER empty and avoids Server/Client SDK conflicts.
    this.rules = getCanonicalRules();
  }

  /**
   * Returns the canonical rules. 
   */
  async getCanonicalRules(): Promise<CanonicalRule[]> {
    return this.rules;
  }

  /**
   * Returns fully expanded date instances (2026-2029).
   */
  async getRecords(): Promise<DateIntelligenceRecord[]> {
    const instances: DateIntelligenceRecord[] = [];
    const years = [2026, 2027, 2028, 2029];

    this.rules.forEach(rule => {
      if (rule.temporal_kind === 'recurring' && rule.rule_definition) {
        years.forEach(y => {
          const date = expandRecurrence(rule.rule_definition!, y);
          if (date) {
            instances.push({ 
              ...rule, 
              id: `${rule.rule_id}__${date}`,
              date 
            });
          }
        });
      } else if (rule.date) {
        instances.push({ 
          ...rule, 
          id: `${rule.rule_id}__${rule.date}`,
          date: rule.date 
        });
      }
    });

    this.expanded = instances.sort((a, b) => {
        if (!a.date || !b.date) return 0;
        return a.date.localeCompare(b.date);
    });
    return this.expanded;
  }

  async getStatus() {
    return { available: true, version: "4.2.1-stable-registry" };
  }
}

const engine = new AuthoritativeEngine();

export function getSource() {
  return engine;
}
