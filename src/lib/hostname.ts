/**
 * @fileOverview Server-side Hostname Normalization Utility.
 * Normalises input into a bare lowercase hostname or returns null.
 */
const HOST_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/;

export function normalizeAllowedHost(input: unknown): string | null {
  let s = String(input ?? '').trim().toLowerCase();
  if (!s) return null;
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, ''); // strip protocol
  s = s.split(/[\/?#]/)[0];                      // strip path/query/hash
  s = s.replace(/^[^@]*@/, '');                  // strip user:pass@
  s = s.replace(/:\d+$/, '');                    // strip port
  s = s.replace(/\.+$/, '');                     // strip trailing dots
  return HOST_RE.test(s) ? s : null;
}
