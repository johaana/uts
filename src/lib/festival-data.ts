
/**
 * @fileOverview Consumer Library Registry.
 * Acts as the metadata provider for canonical rules.
 * Standardised to FestivalEvent interface for build stability.
 */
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
    canonical_event_id?: string;
}

export const allEvents: FestivalEvent[] = [
    { 
        name: "Dhanteras", 
        canonical_event_id: "IN_DIWALI_DHANTERAS",
        date: "Nov 06, 2026",
        region: "Nationwide",
        type: "Cultural",
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/Rh92QWRF/dhanteras1.webp", 
        description: "The first day of the Diwali sequence, celebrating wealth and prosperity. Traditionally, homes are deep-cleaned to welcome Goddess Lakshmi, and purchasing gold or new utensils is considered auspicious to invite good fortune.", 
        hint: "gold coins",
        slug: "dhanteras"
    },
    { 
        name: "Janmashtami / Dahi Handi", 
        canonical_event_id: "IN_JANMASTHAMI",
        date: "Sep 04, 2026",
        region: "Maharashtra",
        type: "Religious",
        link: "/festivals/janmashtami", 
        image: "https://i.postimg.cc/T3ccXCRv/dahi-handi.jpg", 
        description: "The birth of Lord Krishna, celebrated with human pyramids (Dahi Handi) and massive public processions.", 
        hint: "dahi handi",
        slug: "janmashtami"
    },
    { 
        name: "Ganesh Chaturthi", 
        canonical_event_id: "IN_GANESH_CHATURTHI",
        date: "Sep 15, 2026",
        region: "Maharashtra",
        type: "Religious",
        link: "/festivals/ganesh-chaturthi", 
        image: "https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg", 
        description: "Celebrates the birth of Lord Ganesha, the elephant-headed god of wisdom and beginnings. A spectacular ten-day festival characterized by the installation of handcrafted clay idols, vibrant music, and communal prayers.", 
        hint: "ganesha idol",
        slug: "ganesh-chaturthi"
    },
    { 
        name: "Lohri", 
        date: "Jan 13, 2026",
        region: "North",
        type: "Harvest",
        link: "/festivals/lohri", 
        image: "https://i.postimg.cc/MGgSRZNM/lohri-1.webp", 
        description: "A popular Punjabi folk festival celebrating the winter solstice and harvest.", 
        hint: "lohri bonfire",
        slug: "lohri"
    },
    { 
        name: "Makar Sankranti", 
        date: "Jan 14, 2026",
        region: "Nationwide",
        type: "Harvest",
        aliases: ["Uttarayan", "Maghi"], 
        link: "/festivals/makar-sankranti", 
        image: "https://i.postimg.cc/gJrdvSxD/makar-sankranti.jpg", 
        description: "A festival marking the sun's transit into Capricorn, celebrated with kite flying and feasts.", 
        hint: "kites festival",
        slug: "makar-sankranti"
    },
    { 
        name: "Pongal", 
        date: "Jan 14, 2026",
        region: "South",
        type: "Harvest",
        link: "/festivals/pongal", 
        image: "https://i.postimg.cc/bvmpScwr/pongal.jpg", 
        description: "A four-day harvest festival of gratitude to nature, celebrated in Tamil Nadu.", 
        hint: "pongal dish",
        slug: "pongal"
    },
    { 
        name: "Republic Day", 
        canonical_event_id: "IN_REPUBLIC_DAY",
        date: "Jan 26, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/republic-day", 
        image: "https://picsum.photos/seed/republic26/1200/800", 
        description: "Celebrating the adoption of the Indian Constitution with a grand parade in New Delhi.", 
        hint: "indian army parade",
        slug: "republic-day"
    },
    { 
        name: "Vasant Panchami", 
        date: "Jan 23, 2026",
        region: "Nationwide",
        type: "Seasonal",
        link: "/festivals/vasant-panchami", 
        image: "https://i.postimg.cc/15KsTQn2/Vasant-Panchami.webp", 
        description: "A festival marking the arrival of spring, dedicated to the goddess Saraswati.", 
        hint: "saraswati idol",
        slug: "vasant-panchami"
    },
    { 
        name: "Maha Shivaratri", 
        date: "Feb 15, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/maha-shivaratri", 
        image: "https://i.postimg.cc/52NbWR80/mahashivratri.jpg", 
        description: "A major festival dedicated to the worship of Lord Shiva.", 
        hint: "shiva statue",
        slug: "maha-shivaratri"
    },
    { 
        name: "Holika Dahan", 
        date: "Mar 03, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/holika-dahan", 
        image: "https://i.postimg.cc/qBzWPvvf/holika-dahan.webp", 
        description: "The sacred bonfire ritual on the eve of Holi, symbolizing the victory of truth over evil.", 
        hint: "bonfire festival",
        slug: "holika-dahan"
    },
    { 
        name: "Holi", 
        date: "Mar 04, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/holi", 
        image: "https://i.postimg.cc/0276MjRN/Holi.jpg", 
        description: "The vibrant festival of colors, celebrating spring, love, and the dissolution of social barriers.", 
        hint: "holi celebration",
        slug: "holi"
    },
    { 
        name: "Gudi Padwa", 
        date: "Mar 21, 2026",
        region: "West",
        type: "New Year",
        aliases: ["Ugadi", "Samvatsar Padvo"], 
        link: "/festivals/gudi-padwa", 
        image: "https://i.postimg.cc/DwjFvPcc/gudi-padwa.webp", 
        description: "The Maharashtrian New Year celebration marking the arrival of spring.", 
        hint: "gudi flag",
        slug: "gudi-padwa"
    },
    { 
        name: "Eid al-Fitr", 
        date: "Mar 20, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/eid-al-fitr", 
        image: "https://i.postimg.cc/1tMsX8bp/eid-al-fitr.avif", 
        description: "Marking the end of Ramadan with feasting, prayer, and communal charity.", 
        hint: "eid family",
        slug: "eid-al-fitr"
    },
    { 
        name: "Ram Navami", 
        date: "Mar 27, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/ram-navami", 
        image: "https://i.postimg.cc/Vvqmzy7S/ram-navami.webp", 
        description: "Celebrating the birth of Lord Rama, the embodiment of virtue and righteousness.", 
        hint: "lord rama",
        slug: "ram-navami"
    },
    { 
        name: "Good Friday", 
        date: "Apr 03, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/good-friday", 
        image: "https://picsum.photos/seed/gf26/1200/800", 
        description: "A Christian holiday commemorating the crucifixion of Jesus Christ.", 
        hint: "church cross",
        slug: "good-friday"
    },
    { 
        name: "Diwali (Lakshmi Pujan)", 
        canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA",
        date: "Nov 08, 2026",
        region: "Nationwide",
        type: "Holiday",
        aliases: ["Lakshmi Pujan", "Lakshmi Puja", "Deepavali", "Diwali Amavasya", "Diwali"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "The 'Festival of Lights' is a luminous celebration of the universal triumph of light over darkness and knowledge over ignorance. It commemorates Lord Rama's return to Ayodhya, marked by the lighting of diyas and worship of Goddess Lakshmi.", 
        hint: "lakshmi ganesh puja",
        slug: "diwali"
    },
    { 
        name: "Govardhan Puja", 
        canonical_event_id: "IN_DIWALI_GOVARDHAN",
        date: "Nov 09, 2026",
        region: "North",
        type: "Holiday",
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "Commemorates Lord Krishna lifting the Govardhan Hill to protect his community from torrential rains, symbolizing the sacred bond between humanity and nature.", 
        hint: "mountain of food",
        slug: "govardhan-puja"
    },
    { 
        name: "Bali Pratipada", 
        canonical_event_id: "REG_IN_MH_BALI",
        date: "Nov 10, 2026",
        region: "West",
        type: "Holiday",
        aliases: ["Diwali Padwa", "Bali Pujan", "Padwa"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "The Maharashtrian New Year, celebrating the victory of Lord Vishnu over the demon king Bali and the restoration of cosmic order.", 
        hint: "diwali padwa",
        slug: "bali-pratipada"
    },
    { 
        name: "Bhai Dooj", 
        canonical_event_id: "IN_DIWALI_BHAI_DOOJ",
        date: "Nov 11, 2026",
        region: "West",
        type: "Holiday",
        aliases: ["Bhaubeej", "Bhai Bij", "Bhau Beej"],
        link: "/blog/raksha-bandhan-the-true-spirit-of-siblinghood", 
        image: "https://i.postimg.cc/9MXxXQhY/Raksha-Bandhan.jpg", 
        description: "A day celebrating the lifelong bond between brothers and sisters, marking the heartwarming conclusion of the Diwali sequence with a tilak ceremony and vows of protection.", 
        hint: "sibling bond",
        slug: "bhai-dooj"
    },
    { 
        name: "Independence Day", 
        canonical_event_id: "IN_INDEPENDENCE_DAY",
        country: "India",
        date: "Aug 15, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/independence-day", 
        image: "https://i.postimg.cc/W4kyBGYz/independence-day.avif", 
        description: "Celebrating freedom from colonial rule and the birth of a sovereign nation.", 
        hint: "indian flag",
        slug: "independence-day"
    },
    { 
        name: "Dussehra", 
        canonical_event_id: "IN_DUSSEHRA",
        date: "Oct 20, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/dussehra", 
        image: "https://i.postimg.cc/wMVZW9fk/dussehra.jpg", 
        description: "Vijayadashami marks the triumph of Lord Rama over the demon king Ravana, symbolizing the victory of righteousness (Dharma) over unrighteousness.", 
        hint: "dussehra celebration",
        slug: "dussehra"
    },
    { 
        name: "Songkran", 
        aliases: ["Songkran Festival"],
        date: "Apr 13, 2027",
        region: "Asia",
        country: "Thailand",
        type: "Cultural",
        link: "/festivals/songkran", 
        image: "https://i.postimg.cc/RhHJcbgG/songkran.avif", 
        description: "The Thai New Year festival, a joyous celebration where water symbolizes purification, renewal, and the washing away of the past year's misfortunes.", 
        hint: "water festival",
        slug: "songkran"
    },
    { 
        name: "Nyepi", 
        date: "Mar 19, 2026",
        region: "Asia",
        country: "Indonesia",
        type: "Religious",
        link: "/festivals/nyepi", 
        image: "https://i.postimg.cc/T3Q13KWH/nyepi.webp", 
        description: "The Balinese Day of Silence, dedicated to self-reflection and meditation. For 24 hours, the entire island comes to a standstill to hide from evil spirits.", 
        hint: "ogoh-ogoh statue",
        slug: "nyepi"
    },
    { 
        name: "Thanksgiving", 
        aliases: ["Thanksgiving Day"],
        date: "Nov 26, 2026",
        region: "North America",
        country: "United States",
        type: "Holiday",
        link: "/festivals/thanksgiving", 
        image: "https://i.postimg.cc/Y0vY3MvN/thanksgiving1.webp", 
        description: "A national holiday in the US and Canada celebrating the harvest and other blessings of the past year, rooted in a 1621 feast between Pilgrims and the Wampanoag.", 
        hint: "thanksgiving dinner",
        slug: "thanksgiving"
    },
    { 
        name: "Chinese New Year", 
        aliases: ["Chinese New Year's Day", "Lunar New Year"],
        date: "Feb 17, 2026",
        region: "Asia",
        type: "New Year",
        link: "/festivals/chinese-new-year", 
        image: "https://i.postimg.cc/TYb4tV14/chinese-new-year.webp", 
        description: "The Spring Festival is the most important holiday in Chinese culture, focusing on family reunions, honoring ancestors, and welcoming fortune.", 
        hint: "dragon dance",
        slug: "chinese-new-year"
    }
];

export const internationalEvents = allEvents;
