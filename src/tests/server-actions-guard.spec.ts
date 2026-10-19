import { readFileSync } from 'fs';

/**
 * Every call to requireAdmin must be awaited. An un-awaited async auth check
 * silently turns "UNAUTHORIZED" into "allowed".
 */
const FILES = ['src/app/management/actions.ts', 'src/app/admin/actions.ts'];

describe('server action authorisation guard', () => {
  test.each(FILES)('%s: every requireAdmin(...) call is awaited', (file) => {
    const lines = readFileSync(file, 'utf8').split('\n');
    const offenders = lines
      .map((text, i) => ({ text, line: i + 1 }))
      .filter(({ text }) =>
        /requireAdmin\(/.test(text) &&
        !/function\s+requireAdmin/.test(text) &&
        !/await\s+requireAdmin\(/.test(text)
      );
    expect(offenders).toEqual([]);
  });

  test('widget actions never return a secret', () => {
    const src = readFileSync('src/app/management/actions.ts', 'utf8');
    // We check for potential return properties or variables named secret, rawKey, or widgetSecret
    // that are returned in an object literal.
    expect(src).not.toMatch(/widgetSecret|rawKey|\bsecret\b\s*[,}]/);
  });
});
