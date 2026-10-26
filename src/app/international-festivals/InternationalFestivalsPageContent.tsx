'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { internationalEvents } from "@/lib/festival-data";
import { FestivalCalendar } from '@/components/FestivalCalendar';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Search as SearchIcon, Zap } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export function InternationalFestivalsPageContent() {
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    const uniqueFestivals = useMemo(() => {
        if (!internationalEvents || !Array.isArray(internationalEvents)) return [];
        return Array.from(new Map(
            internationalEvents
                .filter(item => !!item && !!item.name)
                .map(item => [item.name!.split(' (')[0] || "Unknown", item])
        ).values());
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/festivals/directory?region=Global&q=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-4xl mx-auto mb-20 text-center space-y-10">
                    <div className="space-y-6">
                        <div className="flex flex-col items-center gap-3">
                             <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 rounded-full">
                                <Zap className="w-3 h-3 text-[#4FD1C5] fill-current" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#4FD1C5]">Global Planning Index</span>
                            </div>
                            <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">World Festivals.</h1>
                        </div>
                        <p className="text-xl md:text-2xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl mx-auto">
                            Your passport to the world's most vibrant cultural events. Traceable, evidence-backed intelligence for global traditions.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="relative max-w-xl mx-auto group">
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                        <Input 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search world traditions..." 
                            className="h-16 pl-14 pr-6 bg-[#171D3A] border-white/10 rounded-2xl shadow-2xl focus:ring-0 focus:border-[#E8A33D] text-lg text-white"
                        />
                        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#4FD1C5] text-[#0F1428] p-2.5 rounded-xl hover:bg-white transition-all active:scale-95">
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                <div className="space-y-32">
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

                    <section id="library" className="space-y-12">
                        <div className="text-left border-b border-white/5 pb-8 space-y-4">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">GUIDE LIBRARY</span>
                            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Global Specials</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {uniqueFestivals.map((festival) => (
                                <Link href={festival.link || '#'} key={festival.slug || festival.name} className="group">
                                    <Card className="h-full bg-[#171D3A] border-white/5 hover:border-[#4FD1C5]/30 hover:shadow-2xl transition-all duration-500 rounded-[32px] overflow-hidden shadow-xl text-left border-none">
                                        <CardContent className="p-10 flex flex-col items-start h-full relative">
                                            <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#4FD1C5]/10 blur-[60px] opacity-40" />
                                            <div className="w-14 h-14 rounded-2xl bg-[#0F1428] flex items-center justify-center mb-10 transition-transform group-hover:scale-110 duration-500 border border-white/5 shadow-inner">
                                                <Globe className="w-7 h-7 text-[#4FD1C5]" />
                                            </div>
                                            <div className="space-y-4 flex-1">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[9px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.25em]">{festival.region}</span>
                                                    <div className="w-1 h-1 rounded-full bg-white/10"></div>
                                                    <span className="text-[9px] font-mono font-bold text-[#6E7495] uppercase tracking-widest">{festival.type}</span>
                                                </div>
                                                <h3 className="font-headline text-3xl font-bold tracking-tight text-white group-hover:text-[#4FD1C5] transition-colors leading-tight">
                                                    {festival.name?.split(' (')[0] || "Unknown Festival"}
                                                </h3>
                                                <p className="text-sm text-[#9AA1C0] leading-relaxed line-clamp-3 font-medium">
                                                    {festival.description}
                                                </p>
                                            </div>
                                            <div className="pt-12 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                                Explore Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
