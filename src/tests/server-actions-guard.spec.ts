import { readFileSync } from 'fs';

/**
 * @fileOverview Server Action Authorization and Privacy Guard.
 * 
 * Logic:
 * 1. Every requireAdmin/requireActiveUser call must be awaited.
 * 2. Widget actions must never return a raw secret except via the one-time reveal path.
 * 3. Institutional Desk must not accept raw manifest strings (PII Boundary).
 */

const FILES = [
  'src/app/management/actions.ts', 
  'src/app/admin/actions.ts',
  'src/app/international-insurance/orchestrator.ts'
];

describe('server action authorisation guard', () => {
  test.each(FILES)('%s: every require check is awaited', (file) => {
    const lines = readFileSync(file, 'utf8').split('\n');
    const offenders = lines
      .map((text, i) => ({ text, line: i + 1 }))
      .filter(({ text }) =>
        /requireAdmin\(|requireActiveUser\(/.test(text) &&
        !/function\s+requireAdmin|function\s+requireActiveUser/.test(text) &&
        !/await\s+requireAdmin\(|await\s+requireActiveUser\(/.test(text)
      );
    expect(offenders).toEqual([]);
  });

  test('Institutional Desk: Rejects manifestRaw', () => {
    const src = readFileSync('src/app/management/actions.ts', 'utf8');
    // Ensure the payload definition does not include manifestRaw
    expect(src).not.toMatch(/manifestRaw\?:\s*string/);
    // Ensure the function logic does not process manifestRaw
    expect(src).not.toMatch(/payload\.manifestRaw/);
  });

  test('Institutional Desk: Rejects invalid rowCount', () => {
    const src = readFileSync('src/app/management/actions.ts', 'utf8');
    // Verify strict integer check is present
    expect(src).toMatch(/!Number\.isInteger\(rowCount\)/);
    // Verify range check is present
    expect(src).toMatch(/rowCount\s*>\s*100000/);
  });
});
