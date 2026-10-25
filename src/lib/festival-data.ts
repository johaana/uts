/**
 * @fileOverview Consumer Library Registry.
 * Acts as the metadata provider for canonical rules.
 */
export const allEvents = [
    { 
        name: "Janmashtami / Dahi Handi", 
        link: "/festivals/janmashtami", 
        image: "https://i.postimg.cc/T3ccXCRv/dahi-handi.jpg", 
        description: "The birth of Lord Krishna, celebrated with human pyramids (Dahi Handi) and massive public processions.", 
        hint: "dahi handi" 
    },
    { 
        name: "Ganesh Chaturthi", 
        link: "/festivals/ganesh-chaturthi", 
        image: "https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg", 
        description: "Celebrating the arrival of Lord Ganesha. Expect full commercial closures in Maharashtra.", 
        hint: "ganesha idol" 
    },
    { 
        name: "Lohri", 
        link: "/festivals/lohri", 
        image: "https://i.postimg.cc/MGgSRZNM/lohri-1.webp", 
        description: "A popular Punjabi folk festival celebrating the winter solstice and harvest.", 
        hint: "lohri bonfire" 
    },
    { name: "Makar Sankranti", aliases: ["Uttarayan", "Maghi"], link: "/festivals/makar-sankranti", image: "https://i.postimg.cc/gJrdvSxD/makar-sankranti.jpg", description: "A festival marking the sun's transit into Capricorn, celebrated with kite flying and feasts.", hint: "kites festival" },
    { name: "Pongal", link: "/festivals/pongal", image: "https://i.postimg.cc/bvmpScwr/pongal.jpg", description: "A four-day harvest festival of gratitude to nature, celebrated in Tamil Nadu.", hint: "pongal dish" },
    { name: "Republic Day", link: "/festivals/republic-day", image: "https://picsum.photos/seed/republic26/1200/800", description: "Celebrating the adoption of the Indian Constitution with a grand parade.", hint: "indian army parade" },
    { name: "Vasant Panchami", link: "/festivals/vasant-panchami", image: "https://i.postimg.cc/15KsTQn2/Vasant-Panchami.webp", description: "A festival marking the arrival of spring, dedicated to the goddess Saraswati.", hint: "saraswati idol" },
    { name: "Maha Shivaratri", link: "/festivals/maha-shivaratri", image: "https://i.postimg.cc/52NbWR80/mahashivratri.jpg", description: "A major festival dedicated to the worship of Lord Shiva.", hint: "shiva statue" },
    { name: "Holika Dahan", link: "/festivals/holika-dahan", image: "https://i.postimg.cc/qBzWPvvf/holika-dahan.webp", description: "The sacred bonfire ritual on the eve of Holi.", hint: "bonfire festival" },
    { name: "Holi", link: "/festivals/holi", image: "https://i.postimg.cc/0276MjRN/Holi.jpg", description: "The vibrant festival of colors, celebrating spring and love.", hint: "holi celebration" },
    { name: "Gudi Padwa", aliases: ["Ugadi", "Samvatsar Padvo"], link: "/festivals/gudi-padwa", image: "https://i.postimg.cc/DwjFvPcc/gudi-padwa.webp", description: "The Maharashtrian New Year celebration.", hint: "gudi flag" },
    { name: "Eid al-Fitr", link: "/festivals/eid-al-fitr", image: "https://i.postimg.cc/1tMsX8bp/eid-al-fitr.avif", description: "Marking the end of Ramadan with feasting and prayer.", hint: "eid family" },
    { name: "Ram Navami", link: "/festivals/ram-navami", image: "https://i.postimg.cc/Vvqmzy7S/ram-navami.webp", description: "Celebrating the birth of Lord Rama.", hint: "lord rama" },
    { name: "Good Friday", link: "/festivals/good-friday", image: "https://picsum.photos/seed/gf26/1200/800", description: "A Christian holiday commemorating the crucifixion of Jesus.", hint: "church cross" },
    { 
        name: "Diwali (Lakshmi Pujan)", 
        aliases: ["Lakshmi Pujan", "Lakshmi Puja", "Deepavali", "Diwali Amavasya"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "The main day of Diwali, for worshipping Goddess Lakshmi.", 
        hint: "lakshmi ganesh puja" 
    },
    { 
        name: "Bali Pratipada (Diwali Padwa)", 
        aliases: ["Diwali Padwa", "Bali Pujan", "Padwa"],
        link: "/festivals/diwali", 
        image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp", 
        description: "The fourth day of Diwali, celebrated as Bali Pratipada in Maharashtra.", 
        hint: "diwali padwa" 
    },
    { 
        name: "Bhai Dooj / Bhaubeej", 
        aliases: ["Bhaubeej", "Bhai Bij", "Bhau Beej", "Brother's Day"],
        link: "/blog/raksha-bandhan-the-true-spirit-of-siblinghood", 
        image: "https://i.postimg.cc/9MXxXQhY/Raksha-Bandhan.jpg", 
        description: "A day celebrating the bond between brothers and sisters, marking the conclusion of the Diwali sequence.", 
        hint: "sibling bond" 
    },
    { name: "Christmas Day", link: "/festivals/christmas", image: "https://i.postimg.cc/rpDTKRn2/Christmas.webp", description: "The global celebration of the birth of Jesus Christ.", hint: "christmas decor" },
    { name: "Harbin Ice and Snow Festival", link: "/festivals/harbin-ice-festival", image: "https://i.postimg.cc/Xvs535ZK/Harbin-Ice-and-Snow-Festival.webp", description: "A breathtaking winter festival featuring gigantic, illuminated ice and snow sculptures.", hint: "ice sculptures" },
    { name: "Chinese New Year", aliases: ["Lunar New Year", "Spring Festival"], link: "/festivals/chinese-new-year", image: "https://i.postimg.cc/TYb4tV14/chinese-new-year.webp", description: "The vibrant start of the lunar calendar, celebrated across Asia.", hint: "dragon dance" },
    { name: "Carnival", link: "/festivals/carnival", image: "https://i.postimg.cc/0r1MZd3v/Carnival.jpg", description: "The world's most famous street party in Rio, with dazzling samba parades.", hint: "brazil carnival" },
    { name: "St. Patrick's Day", link: "/festivals/st-patricks-day", image: "https://i.postimg.cc/1XTmKpWH/St-Patrick-s-Day-Ireland-Global.avif", description: "A global celebration of Irish culture with parades and festivities.", hint: "irish parade" },
    { name: "La Tomatina", link: "/festivals/la-tomatina", image: "https://i.postimg.cc/GhwH7wCz/la-tomatina1.jpg", description: "The world's most famous food fight.", hint: "tomato fight" },
    { name: "Oktoberfest", link: "/festivals/oktoberfest", image: "https://i.postimg.cc/g0q0PLJz/Oktoberfest-Munich.jpg", description: "The world's largest beer festival.", hint: "beer festival" },
    { name: "New Year's Day", link: "/festivals/new-years-day", image: "https://i.postimg.cc/nzHVdBx9/new-year-s-day.png", description: "A global celebration of fresh starts and new beginnings.", hint: "fireworks celebration" },
];

export const internationalEvents = allEvents; 
