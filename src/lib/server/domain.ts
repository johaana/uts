/**
 * @fileOverview Server-side Domain and Origin Validation Utilities.
 * Implements strict normalization and exact-match logic for partner domains.
 */

const HOST_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/;

/**
 * Extracts and lowercases the hostname from a given URL, Origin, or bare domain string.
 * @param input The raw Origin, Referer, or domain value.
 */
export function normalizeHostname(input: string | null): string | null {
  if (!input) return null;
  
  let s = input.trim().toLowerCase();
  
  try {
    // 1. Handle full URLs or Origin headers with protocols
    if (s.includes('://')) {
      const url = new URL(s);
      s = url.hostname;
    } else {
      // 2. Handle bare domains or hostnames with ports (e.g., "example.com:8080")
      s = s.split(':')[0];
    }
    
    // 3. Remove trailing dots occasionally seen in DNS
    if (s.endsWith('.')) {
      s = s.slice(0, -1);
    }
    
    // 4. Validate against RFC standards
    return HOST_RE.test(s) ? s : null;
  } catch (e) {
    return null;
  }
}

/**
 * Validates a request origin against a list of allowed domains.
 * Enforces exact hostname matching (no unsafe substring matches).
 */
export function validateOrigin(input: string | null, allowedDomains: string[]): boolean {
  const hostname = normalizeHostname(input);
  if (!hostname) return false;

  // Ensure allowed domains are also normalized before comparison
  const normalizedAllowed = allowedDomains
    .map(d => normalizeHostname(d))
    .filter(Boolean);

  return normalizedAllowed.includes(hostname);
}
