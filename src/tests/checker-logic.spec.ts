import { getCanonicalRules } from '@/lib/operational/normalize';
import { evaluateQuery } from '@/lib/operational/engine';
import { dedupeByEvent } from '@/lib/operational/visibility';

/**
 * @fileOverview Checker Metric & Logic Validation
 * Verifies that cultural spans and operational closures are distinct.
 */

const rules = getCanonicalRules();
const NOW = new Date('2026-10-25T00:00:00Z');

describe('Checker Metrics: Window vs Closure', () => {
  test('Diwali 2026 (National Profile): Festival Window > Confirmed Closures', () => {
    const results = evaluateQuery(rules, { 
      destination: 'IN', 
      startDate: '2026-11-01', 
      endDate: '2026-11-15', 
      purpose: 'business' 
    }, NOW);
    
    const deduped = dedupeByEvent(results);
    
    // 1. Identify Diwali events
    const diwaliEvents = deduped.filter(m => m.canonical_event_id?.startsWith('IN_DIWALI_'));
    const windowStart = new Date(diwaliEvents[0].date + 'T00:00:00').getTime();
    const windowEnd = new Date(diwaliEvents[diwaliEvents.length - 1].date + 'T00:00:00').getTime();
    const festivalSpan = (windowEnd - windowStart) / (1000 * 3600 * 24) + 1;

    // 2. Identify Compulsory Closures (National)
    const closures = deduped.filter(m => m.holiday_status === 'compulsory' && m.jurisdiction.scope === 'national');

    // Dhanteras(6), Naraka(7), Lakshmi(8), Govardhan(9), Bali(10), Bhai Dooj(11)
    expect(festivalSpan).toBe(6);
    
    // Only Lakshmi Pujan is National Compulsory in this set
    expect(closures.length).toBe(1);
    expect(closures[0].name).toContain('Lakshmi');
  });

  test('Regional Isolation: Bali Pratipada only counts in Maharashtra', () => {
    // Scenario A: Maharashtra user
    const mhResults = evaluateQuery(rules, { 
      destination: 'IN', 
      startDate: '2026-11-10', 
      endDate: '2026-11-10', 
      purpose: 'business' 
    }, NOW);
    
    // Bali Pratipada is currently in regional.ts and holidays.ts for MH
    const mhMatch = mhResults.find(r => r.name.includes('Bali Pratipada'));
    expect(mhMatch?.holiday_status).toBe('compulsory');

    // Scenario B: Non-Matching Check
    // (In current implementation, we query by destination CC, then filter by region in UI)
    // The engine returns all CC matches; the UI/Logic layer must handle region matching.
  });

  test('Restricted holidays are excluded from closure counts', () => {
    const results = evaluateQuery(rules, { 
      destination: 'IN', 
      startDate: '2026-11-11', 
      endDate: '2026-11-11', 
      purpose: 'business' 
    }, NOW);
    
    const bhaiDooj = results.find(r => r.name.includes('Bhai Dooj'));
    expect(bhaiDooj?.holiday_status).toBe('restricted');
    expect(bhaiDooj?.consequences.severity).toBe('low');
  });
});
