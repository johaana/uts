'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Search, RotateCcw, Zap } from "lucide-react";
import Link from "next/link";
import { allEvents } from '@/lib/festival-data';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const regions = ["Nationwide", "North", "South", "East", "West", "Central", "Northeast"];
const sortOptions = ["Name (A-Z)", "Name (Z-A)"];

function DirectoryPageContent() {
    const searchParams = useSearchParams();
    const initialRegion = searchParams.get('region') || 'all';

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState(initialRegion);
    const [sortOrder, setSortOrder] = useState(sortOptions[0]);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedRegion('all');
        setSortOrder(sortOptions[0]);
    };
    
    const filteredAndSortedFestivals = useMemo(() => {
        const uniqueMap = new Map();
        allEvents.forEach((event: any) => {
            const baseSlug = event.slug.split('-202')[0];
            if (!uniqueMap.has(baseSlug)) {
                uniqueMap.set(baseSlug, event);
            }
        });
        
        let list = Array.from(uniqueMap.values());

        list = list.filter(festival => {
            const term = searchTerm.toLowerCase();
            const nameMatch = festival.name.toLowerCase().includes(term) || 
                             (festival.aliases && festival.aliases.some((alias: string) => alias.toLowerCase().includes(term)));
            const regionMatch = selectedRegion === 'all' || (festival.region && festival.region.toLowerCase().includes(selectedRegion.toLowerCase())) || festival.region === 'Nationwide';
            return nameMatch && regionMatch;
        });

        if (sortOrder === "Name (A-Z)") {
            list.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortOrder === "Name (Z-A)") {
            list.sort((a, b) => b.name.localeCompare(a.name));
        }

        return list;
    }, [searchTerm, selectedRegion, sortOrder]);

    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans pb-24 selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-4xl mx-auto mb-20 text-left space-y-6">
                    <div className="flex flex-col items-start gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                            <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">The National Index</span>
                        </div>
                        <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">Indian Festivals.</h1>
                        <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl">
                            A regional directory of the traditions that define the Indian subcontinent. Verified date intelligence for every state and territory.
                        </p>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto space-y-12">
                    {/* Dark Filter Bar */}
                    <div className="bg-[#171D3A] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-2xl sticky top-24 z-30">
                        <div className="relative flex-1 w-full group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                            <Input 
                                placeholder="Search index (e.g. Bhaubeej, Lakshmi Pujan)..." 
                                className="pl-12 bg-transparent border-none focus-visible:ring-0 h-12 text-base text-white placeholder:text-[#6E7495]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="h-8 w-px bg-white/10 hidden md:block"></div>
                        <div className="flex gap-4 w-full md:w-auto px-2">
                            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                                <SelectTrigger className="w-full md:w-48 bg-transparent border-none focus:ring-0 font-bold uppercase tracking-widest text-[10px] text-[#9AA1C0] h-12">
                                    <SelectValue placeholder="All Regions" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                                    <SelectItem value="all">All Regions</SelectItem>
                                    {regions.map(region => (
                                        <SelectItem key={region} value={region}>{region}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button variant="ghost" onClick={resetFilters} className="text-[#6E7495] hover:text-[#E8A33D] h-12 w-12 rounded-full" size="icon">
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Records List */}
                    <div className="space-y-4">
                        {filteredAndSortedFestivals.length > 0 ? filteredAndSortedFestivals.map((festival) => (
                            <Link href={festival.link!} key={festival.slug} className="block group">
                                <div className="bg-[#171D3A] border border-white/5 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-center hover:border-[#E8A33D]/30 transition-all duration-500 shadow-xl">
                                    <div className="flex-1 space-y-4 text-left">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[9px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.3em]">{festival.region}</span>
                                            <div className="w-1 h-1 rounded-full bg-white/10"></div>
                                            <span className="text-[9px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest">{festival.type}</span>
                                        </div>
                                        <h2 className="font-headline text-2xl md:text-5xl font-bold text-white group-hover:text-[#E8A33D] transition-colors tracking-tight">
                                            {festival.name.split(' (')[0]}
                                        </h2>
                                        <p className="text-base text-[#9AA1C0] line-clamp-2 leading-relaxed max-w-3xl font-medium">
                                            {festival.description}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-end shrink-0">
                                        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A33D] opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                            Explore Guide <ArrowRight className="w-4 h-4" />
                                        </div>
                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-[#E8A33D]/10 group-hover:text-[#E8A33D] transition-all ml-4">
                                            <ArrowRight className="h-6 w-6" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <div className="py-32 text-center border-2 border-dashed border-white/10 rounded-[32px] bg-white/[0.02]">
                                <p className="text-[#6E7495] font-display italic text-lg">No matching records found in the national index.</p>
                                <Button onClick={resetFilters} variant="link" className="mt-4 text-[#E8A33D] font-bold uppercase text-[10px] tracking-widest">Reset Search</Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default function DirectoryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0F1428] flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-[#6E7495]">Loading Index...</div>}>
            <DirectoryPageContent />
        </Suspense>
    );
}
