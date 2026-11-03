import { getCanonicalRules } from '@/lib/operational/normalize';
import { evaluateQuery, resolveNow } from '@/lib/operational/engine';
import { isServable, dedupeByEvent } from '@/lib/operational/visibility';

/**
 * @fileOverview Calendar Integrity & Multi-Occurrence Logic.
 * Verifies that distinct events on the same date are preserved.
 */

const rules = getCanonicalRules().filter(isServable);
const NOW = new Date('2026-10-25T00:00:00Z');

const q = (cc: string, a: string, b: string, purpose: any = 'travel') =>
  dedupeByEvent(evaluateQuery(rules, { destination: cc, startDate: a, endDate: b, purpose }, NOW));

const has = (res: any[], date: string, re: RegExp) => res.some(r => r.date === date && re.test(r.name));

describe('Calendar Integrity & Multi-Occurrence Logic', () => {
  test('India Nov 2026: Lakshmi Pujan, Bali Pratipada, Bhai Dooj all present', () => {
    const r = q('IN', '2026-11-01', '2026-11-15');
    // Lakshmi Pujan (8 Nov)
    expect(has(r, '2026-11-08', /Lakshmi|Laxmi/i)).toBe(true);
    // Bali Pratipada (10 Nov)
    expect(has(r, '2026-11-10', /Bali Pratipada/i)).toBe(true);
    // Bhai Dooj (11 Nov)
    expect(has(r, '2026-11-11', /Bhai Dooj|Bhaubeej/i)).toBe(true);
  });

  test('Naraka Chaturdashi is preserved on 7 Nov', () => {
    const r = q('IN', '2026-11-01', '2026-11-15');
    expect(has(r, '2026-11-07', /Naraka/i)).toBe(true);
  });

  test('Bali Pratipada appears exactly once on 10 Nov (Deduplication Check)', () => {
    const r = q('IN', '2026-11-10', '2026-11-10');
    expect(r.filter(ev => /Bali Pratipada/i.test(ev.name))).toHaveLength(1);
  });

  test('Veterans Day (US) and Bhai Dooj (IN) both survive on 11 Nov (Namespacing Check)', () => {
    // Check US side
    const us = q('US', '2026-11-11', '2026-11-11');
    expect(has(us, '2026-11-11', /Veterans Day/i)).toBe(true);
    
    // Check that IDs are unique and namespaced by country to prevent cross-border collision in shared contexts
    const inRes = q('IN', '2026-11-11', '2026-11-11');
    const usRes = q('US', '2026-11-11', '2026-11-11');
    
    expect(inRes[0].id).not.toBe(usRes[0].id);
    expect(inRes[0].id).toContain('__IN__');
    expect(usRes[0].id).toContain('__US__');
  });

  test('Singapore Deepavali and In-Lieu record are correctly linked', () => {
    const r = q('SG', '2026-11-01', '2026-11-15');
    // Deepavali nominal (8 Nov)
    const nominal = r.find(x => x.date === '2026-11-08' && x.name === 'Deepavali');
    // In-lieu (9 Nov)
    const lieu = r.find(x => x.date === '2026-11-09' && x.is_observed);

    expect(nominal).toBeTruthy();
    expect(lieu).toBeTruthy();
    expect(lieu?.observed_of?.toLowerCase()).toContain('deepavali');
    expect(lieu?.nominal_date).toBe('2026-11-08');
  });

  test('Thanksgiving and Christmas are present in late 2026', () => {
    const us = q('US', '2026-11-01', '2026-12-31');
    expect(has(us, '2026-11-26', /Thanksgiving/i)).toBe(true);
    expect(has(us, '2026-12-25', /Christmas/i)).toBe(true);
  });
});
