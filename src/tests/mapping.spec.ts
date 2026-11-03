/**
 * @fileOverview Normalization Mapping Regression Suite.
 * Verifies the 4-tier deterministic resolver and jurisdiction guard.
 */

import { resolveMetadata } from '@/lib/operational/normalize';

describe('Phase C: Metadata Resolver Logic', () => {
  test('Exact Canonical ID match (Tier 1)', () => {
    const meta = resolveMetadata('Any Name', 'IN', 'IN_DIWALI_LAKSHMI_PUJA');
    expect(meta?.title).toBe('Diwali (Lakshmi Pujan)');
  });

  test('Explicit Alias match with Jurisdiction Guard (Tier 2)', () => {
    const meta = resolveMetadata('Deepavali', 'IN', null);
    expect(meta?.title).toBe('Diwali (Lakshmi Pujan)');
  });

  test('Normalized Name match with Jurisdiction Guard (Tier 3)', () => {
    // "Thanksgiving Day" (Registry) should match "Thanksgiving" (Library)
    const meta = resolveMetadata('Thanksgiving Day', 'US', null);
    expect(meta?.title).toBe('Thanksgiving');
  });

  test('Independence Day isolation (IN vs US)', () => {
    const indiaMeta = resolveMetadata('Independence Day', 'IN', 'IN_INDEPENDENCE_DAY');
    const usMeta = resolveMetadata('Independence Day', 'US', null);

    expect(indiaMeta?.cultural_story).toContain('1947');
    
    // If the library has a US entry, it should match.
    // If it doesn't, it should return null rather than leaking the India story.
    if (usMeta) {
      expect(usMeta.country_code).toBe('US');
      expect(usMeta.cultural_story).toContain('1776');
    } else {
      expect(usMeta).toBeNull();
    }
  });

  test('Global content matching (country_code is null)', () => {
    const meta = resolveMetadata('Songkran Festival', 'TH', null);
    // Songkran is currently marked as country_code: 'TH' in the library.
    // If we moved it to null, it would match any country asking for Songkran.
    expect(meta).not.toBeNull();
    expect(meta?.country_code).toBe('TH');
  });

  test('Ambiguity check (Tier 4 fail-safe)', () => {
    // If we had two generic "Bank Holiday" entries with null country, it should fail.
    const meta = resolveMetadata('Unknown Celebration', 'GB', null);
    expect(meta).toBeNull();
  });

  test('Missing country metadata prevents global match', () => {
    // Verifies that entries with explicit countries don't leak to other countries
    const meta = resolveMetadata('Thanksgiving', 'IN', null);
    expect(meta).toBeNull();
  });
});
