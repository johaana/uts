import { getCanonicalRules } from '@/lib/operational/normalize';
import { verifiedCountryCount } from '@/lib/operational/visibility';

/** Countries that have at least one verified, non-placeholder holiday record. Computed from the data, never typed. */
export const VERIFIED_COUNTRY_COUNT: number = verifiedCountryCount(getCanonicalRules() as any[]);
