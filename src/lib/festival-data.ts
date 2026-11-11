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
        aliases: ["Dhantrayodashi"],
        country_code: "IN",
        content_scope: "national",
        cultural_story: "Dhanteras marks the beginning of Diwali. It is a day dedicated to celebrating prosperity and purchasing gold or new utensils to welcome good fortune.",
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
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_ONAM",
        canonical_event_id: "IN_ONAM",
        slug: "onam",
        title: "Onam",
        aliases: ["Thiruvonam"],
        country_code: "IN",
        content_scope: "regional",
        cultural_story: "Kerala's premier harvest festival, celebrating the homecoming of King Mahabali with Pookalams and the grand Onasadya feast.",
        last_reviewed_at: "2026-10-28",
        language: "en",
        editorial_status: "published"
    },
    {
        id: "ED_IN_PONGAL",
        canonical_event_id: "IN_PONGAL",
        slug: "pongal",
        title: "Pongal",
        aliases: ["Thai Pongal"],
        country_code: "IN",
        content_scope: "regional",
        cultural_story: "Tamil Nadu's harvest festival dedicated to the Sun God. Marked by the traditional boiling over of rice in earthen pots.",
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
