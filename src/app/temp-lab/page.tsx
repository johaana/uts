'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Zap, 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  Info,
  Calendar,
  BookOpen,
  MapPin,
  Clock,
  ShieldCheck,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from 'next/link';
import { format, startOfToday, addDays, isAfter } from 'date-fns';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';

export default function DesignLabPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [allRecords, setAllRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'traveler' | 'study' | 'corporate'>('traveler');
  const [activeStrategy, setActiveStrategy] = useState<'search' | 'summary'>('summary');

  useEffect(() => {
    fetch('/api/v1/intelligence/public')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setAllRecords(data.records || []);
        }
        setLoading(false);
      });
  }, []);

  const results = useMemo(() => {
    if (!searchTerm) return [];
    const term = searchTerm.toLowerCase();
    return allRecords.filter(r => 
      r.name.toLowerCase().includes(term) || 
      (COUNTRY_LABELS[r.jurisdiction.country_code] || "").toLowerCase().includes(term) ||
      (r.jurisdiction.region || "").toLowerCase().includes(term)
    );
  }, [searchTerm, allRecords]);

  const upcoming = useMemo(() => {
    const today = startOfToday();
    return allRecords.filter(r => isAfter(new Date(r.date + 'T00:00:00'), today)).slice(0, 8);
  }, [allRecords]);

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-12 md:py-24">
        <div className="container mx-auto px-6 space-y-20">
          
          {/* LAB NAV */}
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 text-center">
             <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                  <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">Design Strategy Lab</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-white">Visual & Logic Workbench</h1>
                <p className="text-lg text-[#9AA1C0] max-w-2xl mx-auto font-medium">Testing search strategies and recommendation stylings with live data.</p>
             </div>

             <div className="flex bg-[#171D3A] p-1 rounded-xl border border-white/5">
                <button 
                  onClick={() => setActiveStrategy('summary')}
                  className={cn("px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all", activeStrategy === 'summary' ? "bg-[#E8A33D] text-black" : "text-[#6E7495] hover:text-white")}
                >
                  Summary Styling
                </button>
                <button 
                  onClick={() => setActiveStrategy('search')}
                  className={cn("px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all", activeStrategy === 'search' ? "bg-[#E8A33D] text-black" : "text-[#6E7495] hover:text-white")}
                >
                  Search Models
                </button>
             </div>
          </div>

          {activeStrategy === 'summary' && (
            <div className="max-w-4xl mx-auto space-y-16 animate-in fade-in duration-500">
               <div className="text-center space-y-4">
                  <h2 className="text-2xl font-serif font-bold text-white">Recommendation Styling Options</h2>
                  <p className="text-sm text-[#9AA1C0]">How should we show the "Winning Insight"?</p>
               </div>

               <div className="grid gap-12">
                  {/* OPTION A */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Option A: The Gold Intent</p>
                    <div className="p-8 bg-[#171D3A] rounded-[32px] border border-white/5 text-center">
                       <p className="text-lg font-bold text-[#E8A33D]">
                         Found 12 opportunities to maximize your vacation time. Scroll below to see specific leave-bridge recommendations for each.
                       </p>
                    </div>
                  </div>

                  {/* OPTION B */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Option B: The Editorial Guide</p>
                    <div className="p-8 bg-[#171D3A] rounded-[32px] border border-white/5 text-center">
                       <p className="text-xl font-serif italic text-[#F4F1E8]/90 leading-relaxed">
                         "Found 12 opportunities to maximize your vacation time. Scroll below to see specific leave-bridge recommendations for each."
                       </p>
                    </div>
                  </div>

                  {/* OPTION C */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Option C: The Dossier Quote</p>
                    <div className="p-8 bg-[#171D3A] rounded-[32px] border border-white/5 flex flex-col items-center">
                        <div className="border-l-4 border-[#E8A33D] pl-6 py-2">
                           <p className="text-lg font-bold text-[#E8A33D] italic text-left">
                             Found 12 opportunities to maximize your vacation time. Scroll below to see specific leave-bridge recommendations for each.
                           </p>
                        </div>
                    </div>
                  </div>

                  {/* OPTION D */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Option D: Semantic Highlight (Mode-Aware)</p>
                    <div className="grid md:grid-cols-2 gap-4">
                       <div className="p-6 bg-[#171D3A] rounded-2xl border border-white/5 text-center space-y-2">
                          <span className="text-[9px] font-bold text-[#E8A33D] uppercase tracking-widest">Travel Mode</span>
                          <p className="text-sm font-bold text-[#E8A33D] italic">Found 12 opportunities to maximize your vacation time.</p>
                       </div>
                       <div className="p-6 bg-[#171D3A] rounded-2xl border border-white/5 text-center space-y-2">
                          <span className="text-[9px] font-bold text-[#4FD1C5] uppercase tracking-widest">Study Mode</span>
                          <p className="text-sm font-bold text-[#4FD1C5] italic">Identified 3 periods of restricted access.</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {activeStrategy === 'search' && (
            <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in duration-500">
               {/* SEARCH INPUT */}
               <div className="relative group max-w-xl mx-auto">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-all" />
                  <Input 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Search by event or country (e.g. Onam, India)..." 
                    className="h-16 pl-14 pr-16 bg-[#171D3A] border-white/10 rounded-2xl shadow-2xl focus:ring-0 focus:border-[#E8A33D] text-lg text-white"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm("")} className="absolute right-5 top-1/2 -translate-y-1/2 text-[#6E7495] hover:text-white">
                      <Clock className="w-4 h-4" />
                    </button>
                  )}
               </div>

               {/* STRATEGY 1: SPOTLIGHT */}
               <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Strategy 1: Dynamic Spotlight</span>
                    <div className="h-px flex-1 bg-white/5"></div>
                  </div>
                  {results.length > 0 ? (
                    <Card className="bg-[#1E2650] border-gold/20 border-2 overflow-hidden shadow-3xl rounded-[32px] animate-in slide-in-from-bottom-4 duration-700">
                       <div className="flex flex-col md:flex-row items-stretch">
                          <div className="md:w-2/5 relative min-h-[300px]">
                             <img src={`https://picsum.photos/seed/${results[0].id}/600/400`} className="absolute inset-0 w-full h-full object-cover" alt={results[0].name} />
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1E2650]" />
                          </div>
                          <div className="md:w-3/5 p-10 flex flex-col justify-center space-y-6 text-left">
                             <div className="space-y-2">
                                <Badge variant="outline" className="text-[9px] uppercase border-gold/40 text-gold font-bold tracking-widest">{results[0].category}</Badge>
                                <h3 className="text-4xl font-serif font-bold text-white">{results[0].name}</h3>
                                <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-widest">{COUNTRY_LABELS[results[0].jurisdiction.country_code]} · {results[0].date}</p>
                             </div>
                             <p className="text-[#9AA1C0] leading-relaxed italic border-l-2 border-gold/30 pl-4">"{results[0].consequences.implication}"</p>
                             <button className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-[0.2em] hover:translate-x-2 transition-transform">Explore Guide <ArrowRight className="w-4 h-4" /></button>
                          </div>
                       </div>
                    </Card>
                  ) : (
                    <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[32px] opacity-40">
                       <p className="text-sm">Type "Onam" or "India" to see the Spotlight trigger.</p>
                    </div>
                  )}
               </div>

               {/* STRATEGY 2: RADAR CAROUSEL */}
               <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em]">Strategy 2: Radar Carousel</span>
                    <div className="h-px flex-1 bg-white/5"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                     {upcoming.map((item) => (
                       <Card key={item.id} className="bg-[#171D3A] border-white/5 overflow-hidden hover:border-[#4FD1C5]/30 transition-all text-left">
                          <div className="h-32 relative">
                             <img src={`https://picsum.photos/seed/${item.id}/400/200`} className="absolute inset-0 w-full h-full object-cover opacity-60" alt={item.name} />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#171D3A] to-transparent" />
                             <Badge className="absolute top-3 left-3 bg-[#4FD1C5]/20 text-[#4FD1C5] text-[7px] font-bold uppercase border-none">{item.jurisdiction.country_code}</Badge>
                          </div>
                          <CardContent className="p-4 space-y-1">
                             <span className="text-[9px] font-mono text-[#6E7495] font-bold uppercase">{item.date}</span>
                             <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
                             <p className="text-[10px] text-[#9AA1C0] line-clamp-2 leading-relaxed">{item.consequences.implication}</p>
                          </CardContent>
                       </Card>
                     ))}
                  </div>
               </div>
            </div>
          )}

        </div>
      </main>
      
      <Footer />
    </div>
  );
}

