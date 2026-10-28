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
        description: "Dhanteras is the luminous beginning of the Diwali sequence, a day dedicated to celebrating prosperity and the arrival of good fortune. Traditionally, homes are deep-cleaned to welcome Goddess Lakshmi, and families often purchase new gold or utensils as a symbol of the wealth they hope to attract in the coming year.", 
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
        description: "Janmashtami celebrates the birth of Lord Krishna, a central figure in Hindu tradition known for his wisdom and compassion. In cities like Mumbai, the 'Dahi Handi' ritual brings incredible energy to the streets, as teams form human pyramids to break earthen pots of butter, reenacting Krishna's playful childhood.", 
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
        description: "Ganesh Chaturthi is a spectacular ten-day festival celebrating the birth of Lord Ganesha, the elephant-headed god of wisdom and the remover of obstacles. It's a time of immense creativity and community, marked by the installation of beautifully crafted clay idols and concluding with grand immersion processions.", 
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
        description: "Lohri is a vibrant Punjabi folk festival that celebrates the winter solstice and the passing of the shortest day of the year. It's a time of warmth and community, where families gather around bonfires to sing folk songs and express gratitude for a bountiful harvest.", 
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
        description: "Makar Sankranti marks the sun's transition into Capricorn and the beginning of longer, warmer days. It's a joyful festival of renewal, famous for the sight of thousands of colorful kites filling the sky as people celebrate the change of seasons with traditional sweets.", 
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
        description: "Pongal is a heartfelt four-day harvest festival from Tamil Nadu, dedicated to giving thanks to nature. The name refers to the traditional boiling of rice in a new earthen pot until it overflows, representing the abundance and prosperity that families hope for in the coming year.", 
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
        description: "Republic Day honors the date on which the Constitution of India came into effect, marking the country's transition to a sovereign republic. It's a day of immense national pride, most famously celebrated with the grand parade in New Delhi showcasing India's diverse cultural heritage.", 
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
        description: "Vasant Panchami heralds the arrival of spring, a season of new beginnings and growth. Dedicated to Saraswati, the goddess of wisdom and arts, it's a day when students and artists seek blessings for their intellectual and creative journeys.", 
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
        description: "Maha Shivaratri is the 'Great Night of Shiva', a profound time for reflection and meditation. Unlike many festivals celebrated with public revelry, this is a solemn night of vigil where devotees pray for spiritual growth and the overcoming of darkness and ignorance.", 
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
        description: "On the eve of Holi, communities gather around a sacred bonfire for Holika Dahan. This ritual commemorates the legend of Prahlada and symbolizes the ultimate victory of truth and devotion over inner and outer evils.", 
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
        description: "Holi is the exuberant Festival of Colors, a day when social barriers are joyfully set aside. People from all walks of life come together to douse each other in vibrant pigments, celebrating the arrival of spring, the power of love, and the spirit of universal brotherhood.", 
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
        description: "Gudi Padwa marks the start of the Hindu New Year in Maharashtra and the arrival of spring. The hoisting of the 'Gudi' flag outside homes is a beautiful symbol of victory and hope, believed to invite good fortune and protect the household from evil.", 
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
        description: "Eid al-Fitr is a joyful 'Festival of Breaking the Fast', marking the conclusion of the holy month of Ramadan. It's a day of deep gratitude, where families and friends gather for special prayers, feasting, and the sharing of gifts and charity.", 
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
        description: "Ram Navami commemorates the birth of Lord Rama, the seventh avatar of Vishnu. He is revered as the ideal man who lived a life of absolute righteousness, and the day is spent in prayer and reflection on the values of duty and compassion.", 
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
        description: "Good Friday is a solemn Christian observance commemorating the crucifixion of Jesus Christ. It is a day of deep reflection and penance, leading to the celebration of hope and new life on Easter Sunday.", 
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
        description: "Diwali is the Festival of Lights, a time when millions of lamps are lit across India to celebrate the victory of light over darkness. It's a warm, joyful season marking Lord Rama's return to Ayodhya. Families gather to share sweets, light diyas, and welcome Goddess Lakshmi into their homes.", 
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
        description: "Govardhan Puja commemorates the legend of Lord Krishna lifting the Govardhan Hill to protect his community from torrential rains. It's a beautiful celebration of the sacred bond between humanity and nature, marked by the preparation of elaborate food offerings.", 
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
        description: "Bali Pratipada, often called Diwali Padwa, celebrates the victory of Lord Vishnu over the demon king Bali. In Maharashtra, it marks a fresh start for businesses and families, often coinciding with the beginning of a new financial year.", 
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
        description: "Bhai Dooj marks the heartwarming conclusion of the Diwali sequence, celebrating the lifelong bond between brothers and sisters. It's a day of mutual care and affection, where sisters pray for their brother's well-being and brothers vow lifelong protection.", 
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
        description: "Independence Day marks the historic moment in 1947 when India achieved freedom from colonial rule. It's a day of national pride and reflection on the shared values of liberty and democracy that define the modern nation.", 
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
        description: "Dussehra, or Vijayadashami, celebrates the triumph of Lord Rama over the ten-headed demon king Ravana. It's a powerful reminder that righteousness (Dharma) eventually prevails over unrighteousness, culminating in the spectacular burning of effigies in public ceremonies.", 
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
        description: "Songkran is the traditional Thai New Year, where water is the central symbol of purification. While famous for its massive public water fights, the heart of the festival is a time for cleaning homes, visiting temples, and showing respect to elders to welcome a fresh start.", 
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
        description: "Nyepi is the Balinese Day of Silence, a unique time for deep self-reflection and meditation. For 24 hours, the entire island comes to a standstill—with no fire, no work, and no travel—in a collective act of spiritual cleansing and renewal.", 
        hint: "ogoh-ogoh statue",
        slug: "nyepi"
    },
    { 
        name: "Obon", 
        date: "Aug 13, 2026",
        region: "Asia",
        country: "Japan",
        type: "Cultural",
        link: "/festivals/obon-festival", 
        image: "https://i.postimg.cc/jdW1Dkgy/obon1.jpg", 
        description: "Obon is a serene Japanese festival dedicated to honoring the spirits of ancestors. It's a time for family reunions, traditional folk dances (Bon Odori), and the poignant lighting of lanterns to guide spirits back to their resting places.", 
        hint: "japanese lanterns",
        slug: "obon"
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
        description: "Thanksgiving is a national holiday focused on gratitude and family feasting. Rooted in a 1621 harvest meal, it's a day when millions of people travel to be with loved ones and pause to appreciate the year's blessings.", 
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
        description: "Chinese New Year, or the Spring Festival, is a vibrant celebration of family reunions and new beginnings. It's a time for honoring ancestors, sharing festive meals, and ushering in good fortune with iconic red decorations and fireworks.", 
        hint: "dragon dance",
        slug: "chinese-new-year"
    }
];

export const internationalEvents = allEvents;
