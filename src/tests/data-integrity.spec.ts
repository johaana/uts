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

  test('Jurisdictions without rules do not generate observed dates', () => {
    // Republic Day IN 2026 is Jan 26 (Monday). Jan 24 (Sat) shouldn't be observed.
    const results = evaluateQuery(all, {
      destination: 'IN',
      startDate: '2026-01-20',
      endDate: '2026-01-30',
      purpose: 'business'
    }, now);
    
    expect(results.filter(r => r.is_observed)).toHaveLength(0);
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
      
      expect([0, 1]).toContain(diffDays);
    });
  });
});

describe('Provenance (production gate)', () => {
  const sourced = all.filter((r: any) => !r.is_template_placeholder && ['high', 'medium'].includes(r.confidence));

  test('high/medium records have a named source and a specific https URL (no site roots)', () => {
    const bad = sourced.filter((r: any) => {
      const name = String(r.evidence?.source_name ?? '').trim();
      const url = String(r.evidence?.source_url ?? '').trim();
      let ok = name.length > 3 && !/authoritative reference|cia/i.test(name);
      try {
        const u = new URL(url);
        ok = ok && u.protocol === 'https:' && u.pathname.replace(/\/+$/, '').length > 1;
      } catch { ok = false; }
      return !ok;
    }).map((r: any) => `${r.jurisdiction?.country_code} ${r.name}`);
    expect(bad).toEqual([]);
  });
});

describe('Golden dates (independently verified)', () => {
  const GOLDEN: Array<[string, string, string]> = [
    // [country, rule name, 2026 date]
    ['IN', 'Diwali', '2026-11-08'],
    ['IN', 'Dussehra', '2026-10-20'],
    ['IN', 'Republic Day', '2026-01-26'],
    ['IN', 'Independence Day', '2026-08-15'],
    ['IN', 'Gandhi Jayanti', '2026-10-02'],
  ];
  test.each(GOLDEN)('%s %s is %s in 2026', (cc, name, date) => {
    const rule: any = all.find((r: any) => r.jurisdiction?.country_code === cc && r.name === name);
    expect(rule).toBeDefined();
    const d = rule.rule_definition?.dates?.[2026] ?? rule.rule_definition?.dates?.['2026'] ?? rule.date;
    // fixed-date rules have no dates map: compute from month/day
    const resolved = d ?? (rule.rule_definition?.month && rule.rule_definition?.day
      ? `2026-${String(rule.rule_definition.month).padStart(2, '0')}-${String(rule.rule_definition.day).padStart(2, '0')}`
      : undefined);
    expect(resolved).toBe(date);
  });
});

describe('No wrong Diwali dates anywhere in the source tree', () => {
  test('no file pairs Diwali with 29 Oct / 31 Oct 2026', () => {
    const { execSync } = require('child_process');
    const out = execSync(
      `grep -rniE "Diwali.*(29 Oct 2026|Oct 29, 2026|2026-10-29|2026-10-31)|(29 Oct 2026|Oct 29, 2026|2026-10-29|2026-10-31).*Diwali" src --include=*.ts --include=*.tsx || true`,
      { encoding: 'utf8' }
    ).split('\n').filter((l: string) => l && !l.includes('data-integrity.spec.ts') && !l.includes('src/app/blog/'));
    expect(out).toEqual([]);
  });
});

describe('No hand-typed coverage claims', () => {
  test('no "92 jurisdictions/countries" text in source', () => {
    const { execSync } = require('child_process');
    const out = execSync(
      `grep -rniE "\\b92\\+?\\s*(jurisdictions|countries)" src --include=*.ts --include=*.tsx || true`,
      { encoding: 'utf8' }
    ).split('\n').filter((l: string) => l && !l.includes('data-integrity.spec.ts') && !l.includes('src/app/blog/'));
    expect(out).toEqual([]);
  });
});
