/**
 * @fileOverview Shared Editorial Registry (Phase B).
 * Reusable, jurisdiction-aware cultural narratives extracted from editorial pages.
 */
import { EditorialContent } from './operational/types';

export interface FestivalEvent {
    name: string;
    date: string;
    region: string;
    country?: string;
    type: string;
    link?: string;
    image?: string;
    description?: string; // Maps to cultural_story for compat
    hint?: string;
    aliases?: string[];
    longWeekend?: boolean;
    slug?: string;
    canonical_event_id?: string | null;
}

/**
 * THE SHARED EDITORIAL REGISTRY
 * Authoritative source for Cultural Stories and Practical Pro-Tips.
 * Extracted from src/app/festivals/*.tsx
 */
export const EDITORIAL_REGISTRY: EditorialContent[] = [
    {
        id: "ED_IN_DIWALI_DHANTERAS",
        canonical_event_id: "IN_DIWALI_DHANTERAS",
        slug: "diwali",
        title: "Dhanteras",
        aliases: ["Dhantrayodashi", "Dhanatrayodashi"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Dhanteras is the luminous beginning of the Diwali sequence, a day dedicated to celebrating prosperity and the arrival of good fortune. Traditionally, homes are deep-cleaned to welcome Goddess Lakshmi, and families often purchase new gold or utensils as a symbol of the wealth they hope to attract.",
        practical_tips: "Heading out to shop? Check opening hours and transport updates before you leave. If you're visiting a particular area, planning your route ahead can save you a last-minute detour.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_IN_DIWALI_LAKSHMI",
        canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
        slug: "diwali",
        title: "Diwali (Lakshmi Pujan)",
        aliases: ["Deepavali", "Laxmi Puja", "Diwali Amavasya"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Lakshmi Pujan honours Goddess Lakshmi, associated with prosperity and abundance. Families and businesses perform prayers and rituals, often illuminating their spaces with lamps as part of Diwali celebrations.",
        additional_insight: "In some business communities, Diwali is associated with worship of account books and the beginning of a new financial year. The practice varies by community and business tradition.",
        practical_tips: "Lakshmi Pujan can affect normal schedules differently across locations. Check local bank and market hours, public transport timings and any published service changes before travelling.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_IN_DIWALI_GOVARDHAN",
        canonical_event_id: "IN_DIWALI_GOVARDHAN",
        slug: "diwali",
        title: "Govardhan Puja",
        aliases: ["Annakut"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Govardhan Puja commemorates the legend of Lord Krishna lifting the Govardhan Hill to protect his community from torrential rains. It celebrates the sacred bond between humanity and nature.",
        practical_tips: "Check local guidance as some regional offices and services in North India may operate on modified schedules.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_IN_DIWALI_BHAI_DOOJ",
        canonical_event_id: "IN_DIWALI_BHAI_DOOJ",
        slug: "diwali",
        title: "Bhai Dooj",
        aliases: ["Bhaubeej", "Bhai Bij", "Bhai Phonta"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Bhai Dooj celebrates the bond between brothers and sisters. Sisters traditionally apply a tilak, perform aarti and pray for their brothers' well-being, while families share meals and exchange gifts.",
        additional_insight: "The observance has different regional names and customs. It is known as Bhau Beej in Maharashtra and Bhai Phonta in Bengal, with distinctive rituals in each tradition.",
        practical_tips: "Traditionally a time for siblings to come together. If you're visiting family, it's worth confirming your travel arrangements and timing in advance.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_TH_SONGKRAN",
        canonical_event_id: null,
        slug: "songkran",
        title: "Songkran Festival",
        aliases: ["Thai New Year"],
        country_code: "TH",
        content_scope: "national",
        cultural_story: "Songkran is the traditional Thai New Year, where water is the central symbol of purification. While famous for its massive public water fights, the heart of the festival is a time for cleaning homes, visiting temples, and showing respect to elders.",
        practical_tips: "If you're travelling during Songkran, check local guidance for road closures and water-festival areas before planning your route.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_ID_NYEPI",
        canonical_event_id: null,
        slug: "nyepi",
        title: "Nyepi",
        aliases: ["Day of Silence"],
        country_code: "ID",
        content_scope: "regional",
        cultural_story: "Nyepi is the Balinese Day of Silence, marking the Saka New Year. For 24 hours, the entire island comes to a standstill—with no fire, no work, and no travel—in a collective act of spiritual cleansing.",
        practical_tips: "Bali comes to a total standstill. Expect full closures of all businesses and transport, including the international airport.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_JP_OBON",
        canonical_event_id: null,
        slug: "obon-festival",
        title: "Obon",
        aliases: ["Bon Festival"],
        country_code: "JP",
        content_scope: "national",
        cultural_story: "Obon is a serene Japanese festival dedicated to honoring the spirits of ancestors. It is a time for family reunions, traditional Bon Odori dances, and the poignant lighting of lanterns to guide spirits.",
        practical_tips: "One of Japan's peak travel periods. Confirm all transport and accommodation well in advance as local availability is highly constrained.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_US_THANKSGIVING",
        canonical_event_id: null,
        slug: "thanksgiving",
        title: "Thanksgiving",
        aliases: ["Thanksgiving Day"],
        country_code: "US",
        content_scope: "national",
        cultural_story: "Thanksgiving is a national holiday focused on gratitude and family feasting. Rooted in an 1621 harvest meal, it is a day when millions travel to be with loved ones and appreciate the year's blessings.",
        practical_tips: "One of the busiest travel periods in the United States. Expect significant airport congestion and reduced service on public transit.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_IN_REPUBLIC_DAY",
        canonical_event_id: "IN_REPUBLIC_DAY",
        slug: "republic-day",
        title: "Republic Day",
        aliases: [],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Republic Day honors the date on which the Constitution of India came into effect, marking the transition to a sovereign republic. It is celebrated with grand parades showcasing military might and cultural diversity.",
        practical_tips: "Major security and traffic protocols apply in New Delhi. Check city-specific transport advisories if travelling near parade routes.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_IN_INDEPENDENCE",
        canonical_event_id: "IN_INDEPENDENCE_DAY",
        slug: "independence-day",
        title: "Independence Day",
        aliases: [],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Independence Day marks the historic moment in 1947 when India achieved freedom from colonial rule. It's a day of national pride and reflection on the shared values of liberty and democracy.",
        practical_tips: "Public buildings and landmarks are often illuminated. Check local guidance for any planned public ceremonies.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    },
    {
        id: "ED_US_INDEPENDENCE",
        canonical_event_id: null,
        slug: "independence-day-us",
        title: "Independence Day",
        aliases: ["Fourth of July"],
        country_code: "US",
        content_scope: "national",
        cultural_story: "Independence Day is a federal holiday in the United States commemorating the Declaration of Independence in 1776. It is characterized by parades, fireworks, and community gatherings.",
        practical_tips: "Expect widespread federal office and bank closures. Many local transport services operate on Sunday schedules.",
        language: "en",
        editorial_status: "published",
        last_reviewed_at: "2026-10-28"
    }
];

/**
 * COMPATIBILITY LAYER: Maps EDITORIAL_REGISTRY back to the legacy allEvents list.
 * This preserves existing logic until Phase C.
 */
export const allEvents: FestivalEvent[] = EDITORIAL_REGISTRY.map(ed => ({
    name: ed.title,
    date: "Multiple", // Legacy field not meaningful here
    region: ed.content_scope,
    country: ed.country_code || undefined,
    type: "Cultural",
    link: `/festivals/${ed.slug}`,
    image: `https://picsum.photos/seed/${ed.id}/600/400`,
    description: ed.cultural_story,
    aliases: ed.aliases,
    slug: ed.slug,
    canonical_event_id: ed.canonical_event_id
}));

export const internationalEvents = allEvents;
