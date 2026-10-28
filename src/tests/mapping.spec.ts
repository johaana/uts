/**
 * @fileOverview Normalization Mapping Regression Suite.
 * Verifies that legal names correctly map to cultural narratives.
 */

import { resolveMetadata } from '@/lib/operational/normalize';

describe('Stage 1 Mapping Fix: Narrative Visibility', () => {
  test('Thanksgiving Day maps to Thanksgiving narrative (US)', () => {
    const meta = resolveMetadata('Thanksgiving Day', 'US', null);
    expect(meta?.description).toContain('1621 feast');
  });

  test('Chinese New Year\'s Day maps to Chinese New Year narrative', () => {
    const meta = resolveMetadata("Chinese New Year's Day", 'CN', null);
    expect(meta?.description).toContain('Spring Festival');
  });

  test('Diwali (Lakshmi Pujan) maps to Diwali narrative using stable ID', () => {
    const meta = resolveMetadata('Diwali', 'IN', 'IN_DIWALI_LAKSHMI_PUJA');
    expect(meta?.description).toContain('Festival of Lights');
  });

  test('Dussehra fixed-date record has the correct description (not Republic Day)', () => {
    const meta = resolveMetadata('Dussehra', 'IN', 'IN_DUSSEHRA');
    expect(meta?.description).toContain('Ravana');
    expect(meta?.description).not.toContain('Constitution');
  });

  test('Independence Day (US) does not inherit India story', () => {
    const meta = resolveMetadata('Independence Day', 'US', null);
    // If the library entry for US Independence exists, it should match. 
    // If only IN exists, it should NOT match US.
    if (meta?.country === 'India') {
      fail('US Independence Day matched India library entry');
    }
  });

  test('Bhai Dooj maps correctly using alias', () => {
    const meta = resolveMetadata('Bhaubeej', 'IN', 'IN_DIWALI_BHAI_DOOJ');
    expect(meta?.name).toBe('Bhai Dooj');
  });

  test('Unmapped generic record returns null (no guesswork)', () => {
    const meta = resolveMetadata('Random Banking Holiday', 'GB', null);
    expect(meta).toBeNull();
  });
});
