/**
 * @fileOverview Shared Editorial Registry (Phase B).
 * Reusable, jurisdiction-aware cultural narratives extracted from editorial pages.
 */
import { EditorialContent } from './operational/types';
import placeholderImages from '@/app/lib/placeholder-images.json';

export interface FestivalEvent {
    name: string;
    date: string;
    region: string;
    country?: string;
    type: string;
    link?: string;
    image?: string;
    description?: string; 
    hint?: string;
    aliases?: string[];
    longWeekend?: boolean;
    slug?: string;
    canonical_event_id?: string | null;
}

/**
 * THE SHARED EDITORIAL REGISTRY
 * Authoritative source for Cultural Stories and Practical Pro-Tips.
 * Includes all verified cultural guides for sitemap generation.
 */
export const EDITORIAL_REGISTRY: EditorialContent[] = [
    {
        id: "ED_GLOBAL_NEW_YEAR",
        canonical_event_id: "GLOBAL_NEW_YEAR",
        slug: "new-years-day",
        title: "New Year's Day",
        aliases: ["January 1st"],
        country_code: null, 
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
        country_code: null, 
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
    // Registry expanded with all verified guides for sitemap coverage
    { id: "ED_AKSHAYA_TRITIYA", slug: "akshaya-tritiya", title: "Akshaya Tritiya", country_code: "IN", content_scope: "national", cultural_story: "The day of eternal fortune.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_AKSHAYA_TRITIYA", aliases: [] },
    { id: "ED_ANANT_CHATURDASHI", slug: "anant-chaturdashi", title: "Anant Chaturdashi", country_code: "IN", content_scope: "national", cultural_story: "The grand farewell to Ganesha.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_ANANT_CHATURDASHI", aliases: [] },
    { id: "ED_ASHADHI_EKADASHI", slug: "ashadhi-ekadashi", title: "Ashadhi Ekadashi", country_code: "IN", content_scope: "national", cultural_story: "The great pilgrimage of devotion.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_ASHADHI_EKADASHI", aliases: [] },
    { id: "ED_BASTAR_DUSSEHRA", slug: "bastar-dussehra", title: "Bastar Dussehra", country_code: "IN", content_scope: "regional", cultural_story: "The world's longest festival.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_BASTAR_DUSSEHRA", aliases: [] },
    { id: "ED_BHAGORIA", slug: "bhagoria", title: "Bhagoria", country_code: "IN", content_scope: "regional", cultural_story: "The matchmaking festival.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_BHAGORIA", aliases: [] },
    { id: "ED_BIHU", slug: "bihu", title: "Bihu", country_code: "IN", content_scope: "national", cultural_story: "The rhythmic pulse of Assam.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_BIHU", aliases: [] },
    { id: "ED_BORYEONG_MUD", slug: "boryeong-mud-festival", title: "Boryeong Mud Festival", country_code: "KR", content_scope: "national", cultural_story: "South Korea's messiest celebration.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "KR_BORYEONG_MUD", aliases: [] },
    { id: "ED_BUDDHA_PURNIMA", slug: "buddha-purnima", title: "Buddha Purnima", country_code: "IN", content_scope: "national", cultural_story: "Celebrating the Enlightened One.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_BUDDHA_PURNIMA", aliases: [] },
    { id: "ED_CARNIVAL_RIO", slug: "carnival", title: "Carnival", country_code: "BR", content_scope: "national", cultural_story: "The world's biggest party.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "BR_CARNIVAL", aliases: [] },
    { id: "ED_CHHATH_PUJA", slug: "chhath-puja", title: "Chhath Puja", country_code: "IN", content_scope: "national", cultural_story: "The Vedic sun festival.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_CHHATH_PUJA", aliases: [] },
    { id: "ED_EID_AL_ADHA", slug: "eid-al-adha", title: "Eid al-Adha", country_code: null, content_scope: "global", cultural_story: "The festival of sacrifice.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "GLOBAL_EID_AL_ADHA", aliases: [] },
    { id: "ED_EID_AL_FITR", slug: "eid-al-fitr", title: "Eid al-Fitr", country_code: null, content_scope: "global", cultural_story: "Breaking the fast.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "GLOBAL_EID_AL_FITR", aliases: [] },
    { id: "ED_GANDHI_JAYANTI", slug: "gandhi-jayanti", title: "Gandhi Jayanti", country_code: "IN", content_scope: "national", cultural_story: "Tribute to the Mahatma.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_GANDHI_JAYANTI", aliases: [] },
    { id: "ED_HALLOWEEN", slug: "halloween", title: "Halloween", country_code: null, content_scope: "global", cultural_story: "A night of imagination.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "GLOBAL_HALLOWEEN", aliases: [] },
    { id: "ED_HANUMAN_JAYANTI", slug: "hanuman-jayanti", title: "Hanuman Jayanti", country_code: "IN", content_scope: "national", cultural_story: "Celebrating the mighty ape-god.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_HANUMAN_JAYANTI", aliases: [] },
    { id: "ED_KUKUR_TIHAR", slug: "kukur-tihar", title: "Kukur Tihar", country_code: "NP", content_scope: "national", cultural_story: "Nepal's day of the dogs.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "NP_KUKUR_TIHAR", aliases: [] },
    { id: "ED_LA_TOMATINA", slug: "la-tomatina", title: "La Tomatina", country_code: "ES", content_scope: "national", cultural_story: "The world's biggest food fight.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "ES_LA_TOMATINA", aliases: [] },
    { id: "ED_LOHRI", slug: "lohri", title: "Lohri", country_code: "IN", content_scope: "national", cultural_story: "The bonfire festival of Punjab.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_LOHRI", aliases: [] },
    { id: "ED_MAHA_SHIVARATRI", slug: "maha-shivaratri", title: "Maha Shivaratri", country_code: "IN", content_scope: "national", cultural_story: "The great night of Shiva.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_MAHA_SHIVARATRI", aliases: [] },
    { id: "ED_ONAM", slug: "onam", title: "Onam", country_code: "IN", content_scope: "national", cultural_story: "Kerala's harvest spirit.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_ONAM", aliases: [] },
    { id: "ED_PONGAL", slug: "pongal", title: "Pongal", country_code: "IN", content_scope: "national", cultural_story: "Tamil Nadu's harvest festival.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_PONGAL", aliases: [] },
    { id: "ED_RAKSHA_BANDHAN", slug: "raksha-bandhan", title: "Raksha Bandhan", country_code: "IN", content_scope: "national", cultural_story: "The sacred thread of protection.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_RAKSHA_BANDHAN", aliases: [] },
    { id: "ED_RAM_NAVAMI", slug: "ram-navami", title: "Ram Navami", country_code: "IN", content_scope: "national", cultural_story: "Celebrating the ideal man.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_RAM_NAVAMI", aliases: [] },
    { id: "ED_RATH_YATRA", slug: "rath-yatra", title: "Rath Yatra", country_code: "IN", content_scope: "national", cultural_story: "The grand chariot festival.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_RATH_YATRA", aliases: [] },
    { id: "ED_ST_PATRICKS", slug: "st-patricks-day", title: "St. Patrick's Day", country_code: "IE", content_scope: "national", cultural_story: "Global celebration of Irish culture.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IE_ST_PATRICKS", aliases: [] },
    { id: "ED_THAIPUSAM", slug: "thaipusam", title: "Thaipusam", country_code: null, content_scope: "global", cultural_story: "The burden of faith.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "GLOBAL_THAIPUSAM", aliases: [] },
    { id: "ED_THRISSUR_POORAM", slug: "thrissur-pooram", title: "Thrissur Pooram", country_code: "IN", content_scope: "regional", cultural_story: "The mother of all poorams.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_THRISSUR_POORAM", aliases: [] },
    { id: "ED_UGADI", slug: "ugadi", title: "Ugadi", country_code: "IN", content_scope: "national", cultural_story: "The new year of the Deccan.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_UGADI", aliases: [] },
    { id: "ED_VISHU", slug: "vishu", title: "Vishu", country_code: "IN", content_scope: "regional", cultural_story: "Kerala's astronomical new year.", last_reviewed_at: "2026-10-28", language: "en", editorial_status: "published", canonical_event_id: "IN_VISHU", aliases: [] }
];

function getLibraryImage(slug: string) {
    const registry: Record<string, any> = placeholderImages;
    // Map slugs to registry keys
    const mapping: Record<string, string> = {
        'new-years-day': 'newYearsDay',
        'christmas': 'christmas',
        'thanksgiving': 'thanksgiving',
        'diwali': 'diwali',
        'republic-day': 'republicDay',
        'independence-day': 'independenceDay',
        'ganesh-chaturthi': 'ganeshChaturthi',
        'holi': 'holi',
        'onam': 'onam',
        'janmashtami': 'janmashtami',
        'navratri': 'navratri',
        'st-patricks-day': 'stPatricks',
        'la-tomatina': 'laTomatina',
        'oktoberfest': 'oktoberfest',
        'boryeong-mud-festival': 'mudFestival'
    };
    const key = mapping[slug] || 'worldToday';
    return registry[key]?.url || registry.worldToday.url;
}

export const allEvents: FestivalEvent[] = EDITORIAL_REGISTRY.map(ed => ({
    name: ed.title,
    date: "Calculated",
    region: ed.content_scope,
    country: ed.country_code || undefined,
    type: "Cultural",
    link: `/festivals/${ed.slug}`,
    image: getLibraryImage(ed.slug),
    description: ed.cultural_story,
    aliases: ed.aliases,
    slug: ed.slug,
    canonical_event_id: ed.canonical_event_id
}));

export const internationalEvents = allEvents;
