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
 */
export const EDITORIAL_REGISTRY: EditorialContent[] = [
    {
        id: "ED_GLOBAL_NEW_YEAR",
        canonical_event_id: "GLOBAL_NEW_YEAR",
        slug: "new-years-day",
        title: "New Year's Day",
        aliases: ["January 1st"],
        country_code: null, // Global
        content_scope: "global",
        cultural_story: "A universal celebration of fresh starts and new beginnings according to the Gregorian calendar.",
        practical_tips: "Expect reduced public transport frequencies. Most retail and corporate services are offline for the day.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_GLOBAL_CHRISTMAS",
        canonical_event_id: "GLOBAL_CHRISTMAS",
        slug: "christmas",
        title: "Christmas Day",
        aliases: ["Xmas", "Nativity"],
        country_code: null, // Global
        content_scope: "global",
        cultural_story: "A global celebration commemorating the birth of Jesus Christ, marked by family gatherings, gifting, and messages of peace.",
        practical_tips: "Total commercial shutdown in most Western jurisdictions. In India and Singapore, expect major traffic near church districts and shopping hubs.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_US_THANKSGIVING",
        canonical_event_id: "US_THANKSGIVING",
        slug: "thanksgiving",
        title: "Thanksgiving Day",
        aliases: ["Thanksgiving"],
        country_code: "US",
        content_scope: "national",
        cultural_story: "A primary American holiday centered on gratitude, family, and the historic harvest feast. Represents the largest domestic travel window in the U.S.",
        practical_tips: "Extreme travel density on the preceding Wednesday and following Sunday. Nearly all non-essential retail is closed on Thursday.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_US_JUNETEENTH",
        canonical_event_id: "US_JUNETEENTH",
        slug: "juneteenth",
        title: "Juneteenth",
        aliases: ["Freedom Day", "Jubilee Day", "Juneteenth National Independence Day"],
        country_code: "US",
        content_scope: "national",
        cultural_story: "Commemorates the effective end of slavery in the United States, marking the day in 1865 when news of emancipation reached Galveston, Texas.",
        practical_tips: "Federal holiday. While banks and government offices are closed, most private retail remains open. Communities often host parades and festivals centered on heritage and freedom.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_DIWALI_DHANTERAS",
        canonical_event_id: "IN_DIWALI_DHANTERAS",
        slug: "diwali",
        title: "Dhanteras",
        aliases: ["Dhantrayodashi"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Dhanteras marks the beginning of Diwali. It is a day dedicated to celebrating prosperity and purchasing gold or new utensils to welcome good fortune.",
        practical_tips: "Extreme congestion in gold and jewellery markets. Expect significant traffic delays in urban centres after 4 PM.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_DIWALI_LAKSHMI",
        canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
        slug: "diwali",
        title: "Diwali (Lakshmi Pujan)",
        aliases: ["Deepavali"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "The main day of Diwali. Families illuminate their homes with diyas and perform Lakshmi Puja to seek blessings for wealth and wisdom.",
        practical_tips: "Maximum national impact. Almost all shops and restaurants close early for evening prayers. Massive fireworks activity across all urban areas.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_REPUBLIC_DAY",
        canonical_event_id: "IN_REPUBLIC_DAY",
        slug: "republic-day",
        title: "Republic Day",
        aliases: ["26th January"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Honors the date on which the Constitution of India came into effect in 1950, turning the nation into a newly formed republic.",
        practical_tips: "Extremely tight security in major cities. Central Delhi is completely cordoned off for the parade; expect massive road diversions.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_INDEPENDENCE_DAY",
        canonical_event_id: "IN_INDEPENDENCE_DAY",
        slug: "independence-day",
        title: "Independence Day",
        aliases: ["15th August"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Commemorates the historic day in 1947 when India achieved freedom from British rule, celebrating the nation's sovereignty.",
        practical_tips: "Widespread kite-flying in Northern India. Expect localized crowds in public parks and patriotic ceremonies in all neighbourhoods.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_GANESH_CHATURTHI",
        canonical_event_id: "IN_GANESH_CHATURTHI",
        slug: "ganesh-chaturthi",
        title: "Ganesh Chaturthi",
        aliases: ["Vinayaka Chavithi"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "A spectacular 10-day celebration marking the birth of Lord Ganesha, the remover of obstacles. High density celebrations in Maharashtra.",
        practical_tips: "Major processions (visarjan) on days 1.5, 3, 5, 7, and 10. Avoid coastal roads in Mumbai during evening hours due to massive crowds.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_HOLI",
        canonical_event_id: "IN_HOLI",
        slug: "holi",
        title: "Holi",
        aliases: ["Festival of Colors"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "The exuberant spring festival of colors, celebrating the victory of Prahlada and the arrival of love and playfulness.",
        practical_tips: "Social norms are suspended until 2 PM. Public transport is nearly non-existent in the morning. Stay indoors if you wish to avoid color play.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_US_LABOR_DAY",
        canonical_event_id: "US_LABOR_DAY",
        slug: "labor-day",
        title: "Labor Day",
        aliases: ["Labour Day"],
        country_code: "US",
        content_scope: "national",
        cultural_story: "Honors the contributions and achievements of American workers, traditionally marking the end of the summer season.",
        practical_tips: "Federal holiday. High traffic density on highways; most retail stores hold significant sales events.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    }
];

export const allEvents: FestivalEvent[] = EDITORIAL_REGISTRY.map(ed => ({
    name: ed.title,
    date: "Calculated",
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
