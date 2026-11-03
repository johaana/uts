import { EDITORIAL_REGISTRY } from '@/lib/festival-data';

/**
 * @fileOverview Editorial Registry Integrity Tests (Phase B).
 * Verifies that the data is structured to support jurisdiction isolation.
 */

describe('Phase B: Editorial Registry Integrity', () => {
  test('US and India Independence Day are isolated by country_code', () => {
    const entries = EDITORIAL_REGISTRY.filter(e => e.title === 'Independence Day');
    
    const india = entries.find(e => e.country_code === 'IN');
    const us = entries.find(e => e.country_code === 'US');

    expect(india).toBeDefined();
    expect(us).toBeDefined();
    expect(india?.cultural_story).toContain('1947');
    expect(us?.cultural_story).toContain('1776');
  });

  test('Thanksgiving resolves to US through explicit country_code', () => {
    const thanksgiving = EDITORIAL_REGISTRY.find(e => e.title === 'Thanksgiving');
    expect(thanksgiving?.country_code).toBe('US');
  });

  test('Diwali sequence retains distinct canonical_event_ids', () => {
    const ids = EDITORIAL_REGISTRY
      .filter(e => e.slug === 'diwali')
      .map(e => e.canonical_event_id);

    expect(ids).toContain('IN_DIWALI_DHANTERAS');
    expect(ids).toContain('IN_DIWALI_LAKSHMI_PUJA');
    expect(ids).toContain('IN_DIWALI_BHAI_DOOJ');
  });

  test('All entries have required metadata for Phase C guard', () => {
    EDITORIAL_REGISTRY.forEach(entry => {
      expect(entry.editorial_status).toBe('published');
      expect(entry.content_scope).toBeDefined();
      expect(entry.language).toBe('en');
    });
  });

  test('Aliases do not duplicate primary titles', () => {
    EDITORIAL_REGISTRY.forEach(entry => {
      expect(entry.aliases).not.toContain(entry.title);
    });
  });
});
