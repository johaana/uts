import { redirect } from 'next/navigation';

/**
 * @fileOverview LEGACY REDIRECT
 * Redirects duplicate landing page to root to prevent SEO cannibalization.
 */
export default function GhiLegacyRedirect() {
  redirect('/');
}
