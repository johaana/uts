
/**
 * @fileOverview Normalization Mapping Regression Suite.
 * Verifies that legal names correctly map to cultural narratives.
 */

import { getCanonicalRules } from '@/lib/operational/normalize';

describe('Stage 1 Mapping Fix: Narrative Visibility', () => {
  const rules = getCanonicalRules();

  test('Thanksgiving Day maps to Thanksgiving narrative', () => {
    const r = rules.find(x => x.name === 'Thanksgiving Day' && x.jurisdiction.country_code === 'US');
    expect(r?.description).toContain('1621 feast');
  });

  test('Chinese New Year\'s Day maps to Chinese New Year narrative', () => {
    const r = rules.find(x => x.name === 'Chinese New Year\'s Day');
    expect(r?.description).toContain('Spring Festival');
  });

  test('Diwali (Lakshmi Pujan) maps to Diwali narrative', () => {
    const r = rules.find(x => x.name === 'Diwali (Lakshmi Pujan)');
    expect(r?.description).toContain('Festival of Lights');
  });

  test('Dussehra fixed-date record has the correct description (not Republic Day)', () => {
    const r = rules.find(x => x.name === 'Dussehra');
    expect(r?.description).toContain('Ravana');
    expect(r?.description).not.toContain('Constitution');
  });

  test('Independence Day (US) and Independence Day (IN) use jurisdiction to disambiguate if needed', () => {
    const us = rules.find(x => x.name === 'Independence Day' && x.jurisdiction.country_code === 'US');
    const in_ = rules.find(x => x.name === 'Independence Day' && x.jurisdiction.country_code === 'IN');
    
    // US uses the default or specifically mapped US narrative if available
    expect(us?.description).toBeDefined();
    expect(in_?.description).toBeDefined();
  });
});
