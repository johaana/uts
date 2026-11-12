'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Utensils, 
  ShieldCheck, 
  Info,
  Calendar,
  Zap,
  Globe,
  Loader2,
  Clock,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { allEvents } from '@/lib/festival-data';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const PLACEHOLDERS = [
  "Search 'The Butter Thief'...",
  "Search 'Why coconuts?'...",
  "Search 'The 100 Drums'...",
  "Search 'Victory of good over evil'...",
  "Search 'Floating Lanterns'..."
];

export default function SearchLabPage() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [activeView, setActiveView] = useState<'data' | 'story'>('story');
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Strategy 2: Cycling Placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Functional Search Logic
  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const term = searchQuery.toLowerCase();
    return allEvents.filter(e => 
      e.name.toLowerCase().includes(term) || 
      e.country?.toLowerCase().includes(term) || 
      e.region.toLowerCase().includes(term)
    );
  }, [searchQuery]);

  const handleRandomDiscovery = () => {
    setIsSearching(true);
    setTimeout(() => {
      const randomEvent = allEvents[Math.floor(Math.random() * allEvents.length)];
      setSearchQuery(randomEvent.name);
      setIsSearching(false);
    }, 600);
  };

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-6 space-y-24">
          
          {/* INTRO */}
          <div className="max-w-3xl text-left space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">UX PROTOTYPE LAB</span>
             </div>
             <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter text-white">Search to Story.</h1>
             <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed">
               A functional workbench exploring cinematic strategies for global discovery.
             </p>
          </div>

          {/* WORKING SEARCH WORKBENCH */}
          <section className="space-y-12">
             <div className="bg-[#171D3A] border border-white/5 p-8 md:p-12 rounded-[48px] shadow-3xl space-y-12">
                
                {/* THE SEARCH BAR (STRATEGY 2, 6) */}
                <div className="max-w-2xl mx-auto space-y-6">
                   <div className="relative group">
                      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                      <Input 
                        placeholder={PLACEHOLDERS[placeholderIndex]}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-16 pl-14 pr-44 bg-[#0F1428] border-white/10 rounded-2xl shadow-2xl focus:ring-0 focus:border-[#E8A33D] text-lg text-white transition-all"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           onClick={handleRandomDiscovery}
                           className="w-10 h-10 rounded-xl text-[#6E7495] hover:text-[#4FD1C5] hover:bg-[#4FD1C5]/10"
                         >
                            <Sparkles className={cn("w-5 h-5", isSearching && "animate-spin")} />
                         </Button>
                         <Button className="bg-[#E8A33D] text-[#0F1428] px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-widest active:scale-95 transition-all">
                            Search
                         </Button>
                      </div>
                   </div>
                   <div className="flex flex-wrap justify-center gap-3">
                      {['India', 'Japan', 'Onam', 'Lunar New Year'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setSearchQuery(t)}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] hover:text-white transition-colors"
                        >
                          Try "{t}"
                        </button>
                      ))}
                   </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* RESULTS AREA */}
                <div className="space-y-12">
                   {!searchQuery ? (
                     <div className="space-y-10 animate-in fade-in duration-700">
                        {/* STRATEGY: UPCOMING RADAR CAROUSEL */}
                        <div className="flex items-center justify-between">
                           <div className="text-left space-y-1">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">Strategy 2</span>
                              <h3 className="text-xl font-bold text-white uppercase tracking-tighter">Upcoming Radar</h3>
                           </div>
                           <div className="flex gap-2">
                              {/* Strategy 3: Toggle */}
                              <div className="flex bg-[#0F1428] p-1 rounded-full border border-white/5">
                                 <button 
                                   onClick={() => setActiveView('data')}
                                   className={cn("px-5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all", activeView === 'data' ? "bg-white text-[#0F1428]" : "text-[#6E7495]")}
                                 >
                                   Data
                                 </button>
                                 <button 
                                   onClick={() => setActiveView('story')}
                                   className={cn("px-5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all", activeView === 'story' ? "bg-white text-[#0F1428]" : "text-[#6E7495]")}
                                 >
                                   Story
                                 </button>
                              </div>
                           </div>
                        </div>

                        <Carousel
                          opts={{ align: "start", loop: true }}
                          plugins={[Autoplay({ delay: 4000 })]}
                          className="w-full"
                        >
                          <CarouselContent className="-ml-4">
                            {allEvents.slice(0, 6).map((festival, i) => (
                              <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <Card className="bg-[#0F1428] border-white/10 p-8 text-left space-y-4 rounded-[32px] hover:border-[#E8A33D]/40 transition-all cursor-pointer group">
                                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#E8A33D]">
                                      <Calendar className="w-5 h-5" />
                                   </div>
                                   <div className="space-y-1">
                                      <p className="text-[10px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest">{festival.date}</p>
                                      <h4 className="text-xl font-bold text-white group-hover:text-[#E8A33D] transition-colors">{festival.name}</h4>
                                   </div>
                                   <p className="text-sm text-[#9AA1C0] line-clamp-2 leading-relaxed">{festival.description}</p>
                                   <div className="pt-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                      Explore Story <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                   </div>
                                </Card>
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                        </Carousel>
                     </div>
                   ) : results.length > 0 ? (
                     <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* STRATEGY 1: THE SPOTLIGHT */}
                        <div className="space-y-6">
                           <div className="text-left space-y-1">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Strategy 1 Match</span>
                              <h3 className="text-xl font-bold text-white uppercase tracking-tighter">Featured Narrative</h3>
                           </div>
                           <Card className="bg-[#0F1428] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none relative">
                              <div className="flex flex-col lg:flex-row items-stretch">
                                 <div className="lg:w-[40%] relative min-h-[300px]">
                                    <Image 
                                      src={results[0].image || "https://picsum.photos/seed/lab1/600/400"} 
                                      fill 
                                      className="object-cover" 
                                      alt={results[0].name}
                                      data-ai-hint="festival visual"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0F1428]/60" />
                                 </div>
                                 <div className="lg:w-[60%] p-10 md:p-16 flex flex-col justify-center space-y-8">
                                    <div className="space-y-4">
                                       <div className="flex items-center gap-3">
                                          <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Best Match</Badge>
                                          <span className="text-[9px] font-bold text-[#6E7495] uppercase tracking-widest">{results[0].date}</span>
                                       </div>
                                       <h3 className="text-4xl md:text-6xl font-headline font-bold text-white tracking-tighter leading-none">{results[0].name}</h3>
                                       <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium max-w-2xl">{results[0].description}</p>
                                    </div>
                                    <div className="pt-4 flex items-center gap-6">
                                       <Link href={results[0].link || "#"}>
                                          <Button className="bg-[#E8A33D] text-[#0F1428] font-bold px-10 h-14 rounded-2xl shadow-xl hover:scale-105 transition-all uppercase text-xs tracking-widest">
                                             Enter the Guide <ArrowRight className="ml-2 w-5 h-5" />
                                          </Button>
                                       </Link>
                                    </div>
                                 </div>
                              </div>
                           </Card>
                        </div>

                        {/* SECONDARY RESULTS (LIST) */}
                        {results.length > 1 && (
                          <div className="space-y-6">
                             <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] text-left">Additional Results ({results.length - 1})</h4>
                             <div className="grid gap-3">
                                {results.slice(1).map((r, idx) => (
                                  <div key={idx} className="bg-[#0F1428] border border-white/5 p-6 rounded-2xl flex items-center justify-between group hover:border-white/10 transition-all cursor-pointer">
                                     <div className="flex items-center gap-6">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#6E7495]">
                                           <Globe className="w-4 h-4" />
                                        </div>
                                        <div className="text-left space-y-1">
                                           <h5 className="font-bold text-white group-hover:text-[#4FD1C5] transition-colors">{r.name}</h5>
                                           <p className="text-[10px] font-mono text-[#6E7495] uppercase">{r.region} · {r.date}</p>
                                        </div>
                                     </div>
                                     <ArrowRight className="w-4 h-4 text-[#6E7495] group-hover:text-white transition-all" />
                                  </div>
                                ))}
                             </div>
                          </div>
                        )}
                     </div>
                   ) : (
                     <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-[40px] bg-white/[0.01]">
                        <Info className="w-12 h-12 text-[#6E7495] mx-auto mb-4 opacity-40" />
                        <p className="text-[#6E7495] font-display italic text-lg">No cultural matches found for "{searchQuery}"</p>
                        <Button variant="ghost" onClick={() => setSearchQuery("")} className="mt-4 text-[#E8A33D] font-bold uppercase text-[10px] tracking-widest">
                           <RotateCcw className="w-3 h-3 mr-2" /> Clear Search
                        </Button>
                     </div>
                   )}
                </div>

             </div>
          </section>

          {/* FINAL FOOTNOTE */}
          <div className="text-center space-y-8 py-20 border-t border-white/5">
             <h2 className="text-2xl md:text-4xl font-headline font-bold italic text-[#9AA1C0]">The goal is to transform "finding" into "exploring".</h2>
             <p className="text-sm text-[#6E7495] max-w-xl mx-auto">This lab uses the actual Utsavs internal library to demonstrate how Strategy 1 (Spotlight) and Strategy 2 (Radar) can co-exist to provide a high-trust, cinematic discovery path.</p>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}

