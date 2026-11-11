/**
 * @fileOverview National Index (Directory)
 * Updated for Phase 6: Jurisdiction-Aware Search and Server Boundary.
 */
'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Search, RotateCcw, Zap, Loader2 } from "lucide-react";
import Link from "next/link";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';

const regions = ["Nationwide", "North", "South", "East", "West", "Central", "Northeast"];
const sortOptions = ["Name (A-Z)", "Name (Z-A)"];

function DirectoryPageContent() {
    const searchParams = useSearchParams();
    const initialRegion = searchParams.get('region') || 'all';
    const initialQuery = searchParams.get('q') || '';

    const [searchTerm, setSearchTerm] = useState(initialQuery);
    const [selectedRegion, setSelectedRegion] = useState(initialRegion);
    const [sortOrder, setSortOrder] = useState(sortOptions[0]);
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch from the public data provider
        fetch('/api/v1/intelligence/public')
          .then(res => res.json())
          .then(data => {
            if (data.status === 'success') {
              setRecords(data.records || []);
            }
            setLoading(false);
          })
          .catch(err => {
            console.error('DIRECTORY_FETCH_FAILURE:', err);
            setLoading(false);
          });
    }, []);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedRegion('all');
        setSortOrder(sortOptions[0]);
    };
    
    const filteredAndSortedFestivals = useMemo(() => {
        if (loading) return [];
        
        let list = records.filter(festival => {
            const term = searchTerm.toLowerCase();
            
            // Jurisdiction-Aware Search: Event, Aliases, Country, State, Region
            const nameMatch = festival.name.toLowerCase().includes(term);
            const aliasMatch = festival.aliases && festival.aliases.some((a: string) => a.toLowerCase().includes(term));
            const countryMatch = (COUNTRY_LABELS[festival.jurisdiction.country_code] || "").toLowerCase().includes(term);
            const stateMatch = (festival.jurisdiction.region || "").toLowerCase().includes(term);
            const countryCodeMatch = festival.jurisdiction.country_code.toLowerCase() === term;
            
            const matchesSearch = nameMatch || aliasMatch || countryMatch || stateMatch || countryCodeMatch;
            
            const matchesRegionFilter = selectedRegion === 'all' || 
                                (festival.jurisdiction.region && festival.jurisdiction.region.toLowerCase().includes(selectedRegion.toLowerCase())) || 
                                festival.jurisdiction.scope === 'national';
            
            return matchesSearch && matchesRegionFilter;
        });

        if (sortOrder === "Name (A-Z)") {
            list.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortOrder === "Name (Z-A)") {
            list.sort((a, b) => b.name.localeCompare(a.name));
        }

        return list;
    }, [searchTerm, selectedRegion, sortOrder, records, loading]);

    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans pb-24 selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-4xl mx-auto mb-20 text-left space-y-6">
                    <div className="flex flex-col items-start gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                            <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">Unified Index</span>
                        </div>
                        <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">Global Index.</h1>
                        <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl">
                            The single source of truth for verified holiday intelligence. 
                            <span className="text-white"> Search by event, country, or state.</span>
                        </p>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="bg-[#171D3A] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-2xl sticky top-24 z-30">
                        <div className="relative flex-1 w-full group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                            <Input 
                                placeholder="Search by name, country or state (e.g. Maharashtra)..." 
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

                    <div className="space-y-4">
                        {loading ? (
                           <div className="py-32 text-center">
                              <Loader2 className="w-10 h-10 animate-spin text-[#E8A33D] mx-auto" />
                           </div>
                        ) : filteredAndSortedFestivals.length > 0 ? filteredAndSortedFestivals.map((festival) => (
                            <Link href={festival.link || '#'} key={festival.id} className="block group">
                                <div className="bg-[#171D3A] border border-white/5 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-center hover:border-[#E8A33D]/30 transition-all duration-500 shadow-xl">
                                    <div className="flex-1 space-y-4 text-left">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[9px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.3em]">{COUNTRY_LABELS[festival.jurisdiction.country_code] || festival.jurisdiction.country_code}</span>
                                            <div className="w-1 h-1 rounded-full bg-white/10"></div>
                                            <span className="text-[9px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest">{festival.date}</span>
                                        </div>
                                        <h2 className="font-headline text-2xl md:text-5xl font-bold text-white group-hover:text-[#E8A33D] transition-colors tracking-tight">
                                            {festival.name}
                                        </h2>
                                        <div className="flex flex-wrap items-center gap-4">
                                           {festival.jurisdiction.region && (
                                              <span className="text-[10px] font-bold text-[#E8A33D] uppercase tracking-widest border border-[#E8A33D]/20 px-2 py-0.5 rounded bg-[#E8A33D]/5">
                                                 State: {festival.jurisdiction.region}
                                              </span>
                                           )}
                                           <span className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">
                                              Scope: {festival.jurisdiction.scope}
                                           </span>
                                        </div>
                                        <p className="text-base text-[#9AA1C0] line-clamp-2 leading-relaxed max-w-3xl font-medium">
                                            {festival.description || festival.consequences.implication}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-end shrink-0">
                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-[#E8A33D]/10 group-hover:text-[#E8A33D] transition-all ml-4">
                                            <ArrowRight className="h-6 w-6" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <div className="py-32 text-center border-2 border-dashed border-white/10 rounded-[32px] bg-white/[0.02]">
                                <p className="text-[#6E7495] font-display italic text-lg">No matching records found in the unified index.</p>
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
