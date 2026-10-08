/**
 * @fileOverview Server-side Domain and Origin Validation Utilities.
 * Implements strict normalization and exact-match logic for partner domains.
 */

/**
 * Extracts and lowercases the hostname from a given URL or Origin string.
 * @param origin The raw Origin or Referer header value.
 */
export function normalizeHostname(origin: string | null): string | null {
  if (!origin) return null;
  try {
    const url = new URL(origin);
    let hostname = url.hostname.toLowerCase();
    // Standardize: remove trailing dots occasionally seen in DNS
    if (hostname.endsWith('.')) {
      hostname = hostname.slice(0, -1);
    }
    return hostname;
  } catch (e) {
    return null;
  }
}

/**
 * Validates a request origin against a list of allowed domains.
 * Enforces exact hostname matching (no unsafe substring matches).
 * 
 * Logic:
 * - https://example.com matches example.com
 * - https://www.example.com does NOT match example.com (unless www is in list)
 * - https://evil-example.com does NOT match example.com
 * - https://example.com.evil.com does NOT match example.com
 */
export function validateOrigin(origin: string | null, allowedDomains: string[]): boolean {
  const hostname = normalizeHostname(origin);
  if (!hostname) return false;

  const normalizedAllowed = allowedDomains.map(d => d.toLowerCase().trim());
  return normalizedAllowed.includes(hostname);
}
