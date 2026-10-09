/**
 * Normalises user input into a bare lowercase hostname, or returns null if it
 * is not a valid public hostname. Accepts "https://www.Example.com:8080/path?x#y",
 * "example.com.", "www.example.com" and returns "www.example.com" etc.
 * It does NOT add or remove "www." — the exact hostname the partner types is kept,
 * because widget authorisation is an exact hostname match.
 */
const HOST_RE =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/;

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
