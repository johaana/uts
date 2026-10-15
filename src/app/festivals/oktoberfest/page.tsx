import type { Metadata } from 'next';
import { OktoberfestPageContent } from './OktoberfestPageContent';

export const metadata: Metadata = {
  title: "Oktoberfest: The World's Largest Beer Festival | Utsavs",
  description: "Explore the history and traditions of Oktoberfest in Munich. From the royal wedding origins to the iconic beer tents and Bavarian culture.",
};

export default function OktoberfestPage() {
    return <OktoberfestPageContent />;
}
