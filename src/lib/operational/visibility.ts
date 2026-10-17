/**
 * @fileOverview Data Visibility & Coverage Engine.
 * Enforces Option A: Hide all placeholders from public output.
 */

export const isServable = (r: { is_template_placeholder?: boolean }) => 
  r.is_template_placeholder !== true;

const verified = (r: any) => 
  r.source_dataset === 'HOLIDAYS' && 
  !r.is_template_placeholder && 
  r.confidence !== 'unsourced';

/**
 * Returns the coverage status for a given country code.
 */
export function coverageFor(rules: any[], cc: string): 'not_yet_verified' | 'partial' {
  const verifiedCount = rules.filter(r => 
    r.jurisdiction?.country_code === cc && 
    verified(r)
  ).length;
  
  return verifiedCount === 0 ? 'not_yet_verified' : 'partial';
}

/**
 * Returns the count of unique jurisdictions with verified holiday data.
 */
export function verifiedCountryCount(rules: any[]): number {
  const codes = rules
    .filter(verified)
    .map(r => r.jurisdiction?.country_code);
    
  return new Set(codes).size;
}
