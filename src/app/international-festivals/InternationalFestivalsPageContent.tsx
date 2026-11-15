'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { internationalEvents } from "@/lib/festival-data";
import { FestivalCalendar } from '@/components/FestivalCalendar';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Search as SearchIcon, Zap, Loader2, Info } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { useSearchParams } from "next/navigation";
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import placeholderImages from '@/app/lib/placeholder-images.json';
import Image from 'next/image';

function getLibraryImage(slug: string) {
    const registry: Record<string, any> = placeholderImages;
    const mapping: Record<string, string> = {
        'new-years-day': 'newYearsDay',
        'christmas': 'christmas',
        'thanksgiving': 'thanksgiving',
        'diwali': 'diwali',
        'republic-day': 'republicDay',
        'independence-day': 'independenceDay',
        'ganesh-chaturthi': 'ganeshChaturthi',
        'holi': 'holi',
        'harbin-ice-festival': 'mudFestival',
        'chinese-new-year': 'veniceMasks',
        'carnival': 'carnival',
        'st-patricks-day': 'stPatricks',
        'la-tomatina': 'laTomatina',
        'oktoberfest': 'oktoberfest',
        'onam': 'onam',
        'janmashtami': 'janmashtami',
        'navratri': 'navratri'
    };
    const key = mapping[slug] || 'worldToday';
    return registry[key]?.url || registry.worldToday.url;
}

function SearchableContent() {
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || "");
    const [allRecords, setAllRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/v1/intelligence/public')
          .then(res => res.json())
          .then(data => {
            if (data.status === 'success') {
              setAllRecords(data.records || []);
            }
            setLoading(false);
          })
          .catch(() => setLoading(false));
    }, []);

    const specials = useMemo(() => {
        if (!internationalEvents || !Array.isArray(internationalEvents)) return [];
        return Array.from(new Map(
            internationalEvents
                .filter(item => !!item && !!item.name)
                .map(item => [item.name!.split(' (')[0] || "Unknown", item])
        ).values());
    }, []);

    const filteredRecords = useMemo(() => {
        if (!searchTerm.trim()) return specials;
        
        const term = searchTerm.toLowerCase();
        return allRecords.filter(r => {
            const nameMatch = r.name.toLowerCase().includes(term);
            const countryMatch = (COUNTRY_LABELS[r.jurisdiction.country_code] || "").toLowerCase().includes(term);
            const regionMatch = (r.jurisdiction.region || "").toLowerCase().includes(term);
            return nameMatch || countryMatch || regionMatch;
        });
    }, [searchTerm, allRecords, specials]);

    const isSearching = searchTerm.trim().length > 0;

    return (
        <div className="container mx-auto px-6 py-12 md:py-24">
            <div className="max-w-4xl mx-auto mb-20 text-center space-y-10">
                <div className="space-y-6">
                    <div className="flex flex-col items-center gap-3">
                         <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 rounded-full">
                            <Zap className="w-3 h-3 text-[#4FD1C5] fill-current" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#4FD1C5]">Global Discovery</span>
                        </div>
                        <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">World Festivals.</h1>
                    </div>
                    <p className="text-xl md:text-2xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl mx-auto">
                        Your passport to the world's most vibrant cultural events. Search our full verified library below.
                    </p>
                </div>

                <div className="relative max-w-xl mx-auto group">
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                    <Input 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by name, country or region..." 
                        className="h-16 pl-14 pr-6 bg-[#171D3A] border-white/10 rounded-2xl shadow-2xl focus:ring-0 focus:border-[#E8A33D] text-lg text-white"
                    />
                </div>
            </div>

            <div className="space-y-32">
                <section id="library" className="space-y-12">
                    <div className="text-left border-b border-white/5 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="space-y-2">
                           <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">
                             {isSearching ? "SEARCH RESULTS" : "GUIDE LIBRARY"}
                           </span>
                           <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">
                             {isSearching ? `Matching Traditions (${filteredRecords.length})` : "Global Specials"}
                           </h2>
                        </div>
                        {isSearching && (
                           <Button onClick={() => setSearchTerm("")} variant="ghost" className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest">Clear Search</Button>
                        )}
                    </div>
                    
                    {loading && isSearching ? (
                       <div className="py-24 text-center">
                          <Loader2 className="w-10 h-10 animate-spin text-[#E8A33D] mx-auto" />
                       </div>
                    ) : filteredRecords.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredRecords.map((festival) => {
                                const slug = festival.slug || (festival.link ? festival.link.split('/').pop() : '');
                                const imgUrl = getLibraryImage(slug);
                                
                                return (
                                    <Link href={festival.link || '#'} key={festival.id || festival.name} className="group">
                                        <Card className="h-full bg-[#171D3A] border-white/5 hover:border-[#4FD1C5]/30 hover:shadow-2xl transition-all duration-500 rounded-[32px] overflow-hidden shadow-xl text-left border-none">
                                            <div className="relative aspect-[16/10] overflow-hidden">
                                                <Image 
                                                    src={imgUrl} 
                                                    fill 
                                                    className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                                                    alt={festival.name}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#171D3A] via-[#171D3A]/20 to-transparent" />
                                            </div>
                                            <CardContent className="p-8 flex flex-col items-start h-full relative">
                                                <div className="space-y-4 flex-1">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[9px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.25em]">{festival.jurisdiction?.country_code || festival.region}</span>
                                                        <div className="w-1 h-1 rounded-full bg-white/10"></div>
                                                        <span className="text-[9px] font-mono font-bold text-[#6E7495] uppercase tracking-widest">{festival.date}</span>
                                                    </div>
                                                    <h3 className="font-headline text-3xl font-bold tracking-tight text-white group-hover:text-[#4FD1C5] transition-colors leading-tight">
                                                        {festival.name?.split(' (')[0] || "Unknown Festival"}
                                                    </h3>
                                                    <p className="text-sm text-[#9AA1C0] leading-relaxed line-clamp-3 font-medium">
                                                        {festival.description || festival.consequences?.implication}
                                                    </p>
                                                </div>
                                                <div className="pt-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                                    Explore Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="py-32 text-center border-2 border-dashed border-white/10 rounded-[40px] bg-white/[0.01]">
                           <Info className="w-12 h-12 text-[#6E7495] mx-auto mb-4 opacity-40" />
                           <p className="text-[#6E7495] font-display italic text-lg">No matching traditions found in the library.</p>
                           <Button onClick={() => setSearchTerm("")} variant="link" className="mt-4 text-[#E8A33D] font-bold uppercase text-[10px] tracking-widest">Back to Specials</Button>
                        </div>
                    )}
                </section>

                {!isSearching && (
                    <section id="calendar" className="bg-[#171D3A]/40 p-8 md:p-16 rounded-[40px] border border-white/5">
                        <FestivalCalendar 
                            events={internationalEvents}
                            availableRegions={["Global", "Asia", "Europe", "North America", "South America", "Africa", "Australia"]}
                            availableEventTypes={["Cultural", "Religious", "Holiday", "New Year", "Seasonal"]}
                            title="Global Planning Agenda"
                            description="Monitor major cultural impacts across international jurisdictions. High-fidelity temporal data for professional planning."
                            showLongWeekendInfo={false}
                        />
                    </section>
                )}
            </div>
        </div>
    );
}

export function InternationalFestivalsPageContent() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-[#6E7495]">Initialising Library...</div>}>
               <SearchableContent />
            </Suspense>
        </div>
    );
}
