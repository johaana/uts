import { getCanonicalRules } from '@/lib/operational/normalize';
import { isServable, coverageFor } from '@/lib/operational/visibility';

/**
 * @fileOverview Data Integrity & Honesty Test Suite.
 * Enforces Option A visibility and cross-border logic invariants.
 */

const all = getCanonicalRules() as any[];

describe('Data Honesty (Phase 1)', () => {
  test('placeholders carry no source and are unsourced', () => {
    all.filter(r => r.is_template_placeholder).forEach(r => {
      expect(r.evidence?.source_name ?? null).toBeNull();
      expect(r.confidence).toBe('unsourced');
    });
  });

  test('no placeholder is served to public outputs', () => {
    const servable = all.filter(isServable);
    expect(servable.some(r => r.is_template_placeholder)).toBe(false);
  });

  test('stub countries do not publicly list placeholders (e.g. Christmas in CN)', () => {
    const servable = all.filter(isServable);
    const cnChristmas = servable.filter(r => 
      r.jurisdiction.country_code === 'CN' && 
      r.name === 'Christmas Day'
    );
    expect(cnChristmas).toHaveLength(0);
  });

  test('stub country reports coverage status correctly', () => {
    expect(coverageFor(all, 'CN')).toBe('not_yet_verified');
    expect(coverageFor(all, 'AF')).toBe('not_yet_verified');
  });

  test('verified high-confidence records are still served', () => {
    const servable = all.filter(isServable);
    const republicDay = servable.find(r => 
      r.jurisdiction.country_code === 'IN' && 
      r.name === 'Republic Day'
    );
    expect(republicDay).toBeDefined();
    expect(republicDay?.confidence).toBe('high');
  });
});

describe('India Date Invariants (Audit Point 2)', () => {
  test('Naraka Chaturdashi is 0-1 day before Diwali every year', () => {
    const rules = all.filter(r => r.jurisdiction.country_code === 'IN');
    const diwali = rules.find(r => r.name === 'Diwali')?.rule_definition?.dates;
    const naraka = rules.find(r => r.name.startsWith('Naraka'))?.rule_definition?.dates;

    if (!diwali || !naraka) {
      console.warn("India dates not found in dataset.");
      return;
    }

    const years = Object.keys(naraka);
    years.forEach(y => {
      const dDate = new Date(diwali[y] + 'T00:00:00');
      const nDate = new Date(naraka[y] + 'T00:00:00');
      const diffDays = (dDate.getTime() - nDate.getTime()) / (1000 * 3600 * 24);
      
      // We report the result as-is. 
      // Audit point 2 indicates 2026 might be wrong (11 day gap).
      expect([0, 1]).toContain(diffDays);
    });
  });
});
