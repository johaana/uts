import { getCanonicalRules } from '@/lib/operational/normalize';
import { isServable, coverageFor } from '@/lib/operational/visibility';
import { evaluateQuery } from '@/lib/operational/engine';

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

describe('Temporal Logic: Observed Dates (Phase 3)', () => {
  const now = new Date(Date.UTC(2026, 0, 1));

  test('US Independence Day 2026 (Sat 4 July) returns Fri 3 July as Observed', () => {
    const results = evaluateQuery(all, {
      destination: 'US',
      startDate: '2026-07-01',
      endDate: '2026-07-10',
      purpose: 'business'
    }, now);

    const observed = results.find(r => r.date === '2026-07-03' && r.is_observed);
    const nominal = results.find(r => r.date === '2026-07-04' && !r.is_observed);

    expect(observed).toBeDefined();
    expect(observed?.name).toContain('(Observed)');
    expect(nominal).toBeDefined();
    expect(nominal?.nominal_date).toBeUndefined();
    expect(observed?.nominal_date).toBe('2026-07-04');
  });

  test('Singapore Vesak Day 2026 (Sun 31 May) returns Mon 1 June as In Lieu', () => {
    const results = evaluateQuery(all, {
      destination: 'SG',
      startDate: '2026-05-30',
      endDate: '2026-06-02',
      purpose: 'business'
    }, now);

    const inLieu = results.find(r => r.date === '2026-06-01' && r.is_observed);
    expect(inLieu).toBeDefined();
    expect(inLieu?.name).toContain('(In Lieu)');
  });

  test('Japan Labor Thanksgiving Day 2025 (Sun 23 Nov) returns Mon 24 Nov as Observed', () => {
    const results = evaluateQuery(all, {
      destination: 'JP',
      startDate: '2025-11-20',
      endDate: '2025-11-25',
      purpose: 'business'
    }, now);

    const observed = results.find(r => r.date === '2025-11-24' && r.is_observed);
    expect(observed).toBeDefined();
    expect(observed?.name).toContain('(Observed)');
  });
});

describe('Corridor Coverage (Step 7.2)', () => {
  test('Singapore 2026 has 11 nominal public holidays', () => {
     const sg = all.filter(r => r.jurisdiction.country_code === 'SG' && r.source_dataset === 'HOLIDAYS' && !r.is_template_placeholder);
     // New Year, CNY (2), Hari Raya Puasa, Good Friday, Labour Day, Vesak, Hari Raya Haji, National Day, Deepavali, Christmas
     expect(sg).toHaveLength(11);
  });

  test('US 2026 has 11 nominal federal holidays', () => {
     const us = all.filter(r => r.jurisdiction.country_code === 'US' && r.source_dataset === 'HOLIDAYS' && !r.is_template_placeholder);
     expect(us).toHaveLength(11);
  });
});

describe('India Date Invariants (Audit Point 2)', () => {
  test('Naraka Chaturdashi is 0-1 day before Diwali every year', () => {
    const rules = all.filter(r => r.jurisdiction.country_code === 'IN');
    const diwali = rules.find(r => r.name.includes('Diwali') && r.name.includes('Pujan'))?.rule_definition?.dates;
    const naraka = rules.find(r => r.name.includes('Naraka'))?.rule_definition?.dates;

    if (!diwali || !naraka) {
      console.warn("India dates not found in dataset.");
      return;
    }

    const years = Object.keys(naraka);
    years.forEach(y => {
      const dDate = new Date(diwali[y] + 'T00:00:00');
      const nDate = new Date(naraka[y] + 'T00:00:00');
      const diffDays = (dDate.getTime() - nDate.getTime()) / (1000 * 3600 * 24);
      
      expect([0, 1]).toContain(diffDays);
    });
  });
});
