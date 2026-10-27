'use client';

import { useParams } from 'next/navigation';
import { allEvents, internationalEvents } from '@/lib/festival-data';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { useMemo } from 'react';
import { parse, isValid } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const monthData: { [key: string]: { img: any; tagline: string; next: string; prev: string } } = {
    january: { img: placeholderImages.makarSankranti, tagline: "The year's hopeful dawn, crisp with tradition and new harvests.", next: 'february', prev: 'december' },
    february: { img: placeholderImages.veniceMasks, tagline: "A world of masks, mystique, and blossoming love.", next: 'march', prev: 'january' },
    march: { img: placeholderImages.holi, tagline: "When the world dissolves into a riot of color and joyous release.", next: 'april', prev: 'february' },
    april: { img: placeholderImages.cherryBlossoms, tagline: "A celebration of renewal, faith, and nature's gentle rebirth.", next: 'may', prev: 'march' },
    may: { img: placeholderImages.buddha, tagline: "A time of serene reflection and spiritual enlightenment.", next: 'june', prev: 'april' },
    june: { img: placeholderImages.rathYatra, tagline: "When gods journey among mortals under the summer sun.", next: 'july', prev: 'may' },
    july: { img: placeholderImages.mudFestival, tagline: "A season of pure, unadulterated, messy fun.", next: 'august', prev: 'june' },
    august: { img: placeholderImages.onam, tagline: "The homecoming of kings and the bounty of harvest feasts.", next: 'september', prev: 'july' },
    september: { img: placeholderImages.navratri, tagline: "Nine nights of divine feminine energy and electrifying dance.", next: 'october', prev: 'august' },
    october: { img: placeholderImages.diwali, tagline: "When a million lamps light up the darkest night of the year.", next: 'november', prev: 'september' },
    november: { img: placeholderImages.lanterns, tagline: "A sky full of wishes, floating towards the heavens.", next: 'december', prev: 'october' },
    december: { img: placeholderImages.sikhWarriors, tagline: "A month of bonfires, valor, and cozy, festive cheer.", next: 'january', prev: 'november' },
};


export default function MonthPage() {
    const params = useParams();
    const monthName = (Array.isArray(params.month) ? params.month[0] : params.month) || "";
    const currentMonthKey = monthName.toLowerCase();
    const currentMonthData = monthData[currentMonthKey] || null;

    const monthIndex = useMemo(() => {
        if (!monthName) return -1;
        try {
            const date = new Date(Date.parse(monthName + " 1, 2025"));
            return isNaN(date.getTime()) ? -1 : date.getMonth();
        } catch {
            return -1;
        }
    }, [monthName]);
    
    const allGlobalEvents = useMemo(() => [...allEvents, ...internationalEvents], []);

    const festivals = useMemo(() => {
        if (monthIndex === -1) return [];
        return allGlobalEvents.filter(event => {
            if (!event || !event.date) return false;
            const dateStr = event.date.split(' - ')[0];
            const eventDate = parse(dateStr, 'MMM dd, yyyy', new Date());
            return isValid(eventDate) && eventDate.getMonth() === monthIndex;
        }).sort((a, b) => {
            const dateA = parse(a.date.split(' - ')[0], 'MMM dd, yyyy', new Date());
            const dateB = parse(b.date.split(' - ')[0], 'MMM dd, yyyy', new Date());
            return dateA.getTime() - dateB.getTime();
        });
    }, [monthIndex, allGlobalEvents]);

    if (!currentMonthData) {
        return (
            <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen flex flex-col items-center justify-center p-6">
                <p className="text-[#9AA1C0]">Invalid month. Please return to the calendar.</p>
                <Link href="/calendar"><Button className="mt-4 bg-[#E8A33D] text-[#0F1428] font-bold">Back to Calendar</Button></Link>
            </div>
        )
    }

    return (
        <div className="relative min-h-screen w-full bg-[#0F1428] text-[#F4F1E8]">
            <div className="fixed inset-0 z-0">
                <Image 
                    src={currentMonthData.img.url} 
                    alt={`${monthName} festivals`} 
                    fill
                    className="object-cover opacity-20"
                    data-ai-hint={currentMonthData.img.hint}
                />
                <div className="absolute inset-0 bg-[#0F1428]/80 backdrop-blur-sm"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-12 md:py-24">
                 <div className="text-center mb-12">
                    <h1 className="font-headline text-5xl md:text-8xl font-bold text-white capitalize tracking-tighter">{monthName}</h1>
                    <p className="mt-4 text-lg md:text-2xl text-[#9AA1C0] max-w-2xl mx-auto italic font-medium">{currentMonthData.tagline}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {festivals.map((festival, i) => (
                         <Card key={i} className="bg-[#171D3A] border-white/5 hover:border-white/20 transition-all duration-300 shadow-lg group">
                            <CardContent className="p-6 text-left space-y-4">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#4FD1C5]">{festival.date}</span>
                                    <h3 className="font-headline text-2xl font-bold text-white group-hover:text-[#E8A33D] transition-colors">{festival.name}</h3>
                                </div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#6E7495]">{festival.country || festival.region}</p>
                                <p className="text-[#9AA1C0] text-sm line-clamp-3 leading-relaxed font-medium">{festival.description}</p>
                                {festival.link && (
                                    <Link href={festival.link}>
                                        <Button variant="link" className="p-0 text-[#E8A33D] font-bold uppercase text-[10px] tracking-widest">
                                            Explore <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform"/>
                                        </Button>
                                    </Link>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex justify-between items-center mt-16 pt-12 border-t border-white/10">
                     <Link href={`/calendar/${currentMonthData.prev}`}>
                        <Button variant="ghost" className="text-[#9AA1C0] hover:text-white font-bold uppercase text-[10px] tracking-widest"><ArrowLeft className="w-3 h-3 mr-2" /> {currentMonthData.prev}</Button>
                    </Link>
                     <Link href="/calendar">
                        <Button className="bg-white text-[#0F1428] font-bold uppercase text-[10px] tracking-widest px-8">Yearly View</Button>
                     </Link>
                     <Link href={`/calendar/${currentMonthData.next}`}>
                        <Button variant="ghost" className="text-[#9AA1C0] hover:text-white font-bold uppercase text-[10px] tracking-widest">{currentMonthData.next} <ArrowRight className="ml-2 w-4 h-4" /></Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
