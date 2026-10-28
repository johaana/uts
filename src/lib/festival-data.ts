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
}

export const allEvents: FestivalEvent[] = [
    { 
        name: "Janmashtami / Dahi Handi", 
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
        date: "Jan 26, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/republic-day", 
        image: "https://picsum.photos/seed/republic26/1200/800", 
        description: "Celebrating the adoption of the Indian Constitution with a grand parade.", 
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
        description: "The sacred bonfire ritual on the eve of Holi.", 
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
        description: "The vibrant festival of colors, celebrating spring and love.", 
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
        description: "The Maharashtrian New Year celebration.", 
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
        description: "Marking the end of Ramadan with feasting and prayer.", 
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
        description: "Celebrating the birth of Lord Rama.", 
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
        description: "A Christian holiday commemorating the crucifixion of Jesus.", 
        hint: "church cross",
        slug: "good-friday"
    },
    { 
        name: "Dhanteras", 
        date: "Nov 06, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/Rh92QWRF/dhanteras1.webp", 
        description: "The festivities begin with Dhanteras. 'Dhan' means wealth. On this day, homes are deep-cleaned and decorated to welcome Goddess Lakshmi. Traditionally, it is an auspicious time to purchase gold, silver, or new utensils to invite good fortune.", 
        hint: "gold coins",
        slug: "dhanteras"
    },
    { 
        name: "Diwali (Lakshmi Pujan)", 
        date: "Nov 08, 2026",
        region: "Nationwide",
        type: "Holiday",
        aliases: ["Lakshmi Pujan", "Lakshmi Puja", "Deepavali", "Diwali Amavasya"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "The 'Festival of Lights' is a luminous celebration of the universal triumph of light over darkness and knowledge over ignorance. It commemorates Lord Rama's return to Ayodhya, marked by the lighting of countless earthen lamps (diyas) and the worship of Goddess Lakshmi for abundance.", 
        hint: "lakshmi ganesh puja",
        slug: "diwali"
    },
    { 
        name: "Govardhan Puja", 
        date: "Nov 09, 2026",
        region: "North",
        type: "Holiday",
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "Commemorates the legend of Lord Krishna lifting the Govardhan Hill to shield his community from torrential rains, symbolizing the sacred bond between humanity and nature. It is often celebrated with the preparation of elaborate food offerings representing the mountain.", 
        hint: "mountain of food",
        slug: "govardhan-puja"
    },
    { 
        name: "Bali Pratipada", 
        date: "Nov 10, 2026",
        region: "West",
        type: "Holiday",
        aliases: ["Diwali Padwa", "Bali Pujan", "Padwa"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "Commemorates the victory of Lord Vishnu (in his Vamana avatar) over the demon king Bali. In many regions, it marks the start of a new calendar year and is celebrated with traditional rituals of homecoming and gratitude.", 
        hint: "diwali padwa",
        slug: "bali-pratipada"
    },
    { 
        name: "Bhai Dooj / Bhaubeej", 
        date: "Nov 11, 2026",
        region: "West",
        type: "Holiday",
        aliases: ["Bhaubeej", "Bhai Bij", "Bhau Beej", "Brother's Day"],
        link: "/blog/raksha-bandhan-the-true-spirit-of-siblinghood", 
        image: "https://i.postimg.cc/9MXxXQhY/Raksha-Bandhan.jpg", 
        description: "A day celebrating the lifelong bond between brothers and sisters. Sisters perform a protective 'tilak' ceremony and pray for their brothers' longevity, while brothers offer gifts and vows of protection, marking the heartwarming conclusion of the Diwali sequence.", 
        hint: "sibling bond",
        slug: "bhai-dooj"
    },
    { 
        name: "Independence Day", 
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
        date: "Oct 20, 2026",
        region: "Nationwide",
        type: "Holiday",
        link: "/festivals/dussehra", 
        image: "https://i.postimg.cc/wMVZW9fk/dussehra.jpg", 
        description: "Vijayadashami marks the triumph of Lord Rama over the demon king Ravana, symbolizing the victory of righteousness (Dharma) over unrighteousness. It is celebrated with the burning of colossal effigies and grand processions.", 
        hint: "dussehra celebration",
        slug: "dussehra"
    },
    { 
        name: "Christmas Day", 
        date: "Dec 25, 2026",
        region: "Nationwide",
        type: "Religious",
        link: "/festivals/christmas", 
        image: "https://i.postimg.cc/rpDTKRn2/Christmas.webp", 
        description: "The global celebration of the birth of Jesus Christ.", 
        hint: "christmas decor",
        slug: "christmas"
    },
    { 
        name: "Harbin Ice and Snow Festival", 
        date: "Jan 05, 2026",
        region: "Asia",
        type: "Cultural",
        link: "/festivals/harbin-ice-festival", 
        image: "https://i.postimg.cc/Xvs535ZK/Harbin-Ice-and-Snow-Festival.webp", 
        description: "A breathtaking winter festival featuring gigantic, illuminated ice and snow sculptures.", 
        hint: "ice sculptures",
        slug: "harbin-ice-festival"
    },
    { 
        name: "Chinese New Year", 
        date: "Feb 17, 2026",
        region: "Asia",
        type: "New Year",
        aliases: ["Lunar New Year", "Spring Festival"], 
        link: "/festivals/chinese-new-year", 
        image: "https://i.postimg.cc/TYb4tV14/chinese-new-year.webp", 
        description: "The vibrant start of the lunar calendar, celebrated across Asia.", 
        hint: "dragon dance",
        slug: "chinese-new-year"
    },
    { 
        name: "Carnival", 
        date: "Feb 13, 2026",
        region: "South America",
        type: "Cultural",
        link: "/festivals/carnival", 
        image: "https://i.postimg.cc/0r1MZd3v/Carnival.jpg", 
        description: "The world's most famous street party in Rio, with dazzling samba parades.", 
        hint: "brazil carnival",
        slug: "carnival"
    },
    { 
        name: "St. Patrick's Day", 
        date: "Mar 17, 2026",
        region: "Europe",
        type: "Cultural",
        link: "/festivals/st-patricks-day", 
        image: "https://i.postimg.cc/1XTmKpWH/St-Patrick-s-Day-Ireland-Global.avif", 
        description: "A global celebration of Irish culture with parades and festivities.", 
        hint: "irish parade",
        slug: "st-patricks-day"
    },
    { 
        name: "La Tomatina", 
        date: "Aug 26, 2026",
        region: "Europe",
        type: "Cultural",
        link: "/festivals/la-tomatina", 
        image: "https://i.postimg.cc/GhwH7wCz/la-tomatina1.jpg", 
        description: "The world's famous food fight in Spain.", 
        hint: "tomato fight",
        slug: "la-tomatina"
    },
    { 
        name: "Oktoberfest", 
        date: "Sep 19, 2026",
        region: "Europe",
        type: "Cultural",
        link: "/festivals/oktoberfest", 
        image: "https://i.postimg.cc/g0q0PLJz/Oktoberfest-Munich.jpg", 
        description: "The world's largest beer festival in Munich.", 
        hint: "beer festival",
        slug: "oktoberfest"
    },
    { 
        name: "New Year's Day", 
        date: "Jan 01, 2026",
        region: "Global",
        type: "Holiday",
        link: "/festivals/new-years-day", 
        image: "https://i.postimg.cc/nzHVdBx9/new-year-s-day.png", 
        description: "A global celebration of fresh starts and new beginnings.", 
        hint: "fireworks celebration",
        slug: "new-years-day"
    },
];

export const internationalEvents = allEvents;
