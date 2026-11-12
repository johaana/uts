'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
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
  Info,
  Zap,
  Globe,
  RotateCcw,
  MapPin,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  MessageSquare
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

/**
 * @fileOverview Search to Story Lab v2.0
 * 
 * A functional prototyping space for:
 * 1. Strategy 1: Dynamic Narrative Spotlight
 * 2. Strategy 2: Upcoming Radar Carousel
 * 3. Strategy 3: Geographic Mosaic
 * 4. Strategy 4: Semantic "Ask Utsavs" Interface
 */
export default function SearchLabPage() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [activeStrategy, setActiveStrategy] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);

  // Strategy 2: Cycling Placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Live Search Logic (Connected to real internal data)
  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const term = searchQuery.toLowerCase();
    return allEvents.filter(e => 
      e.name.toLowerCase().includes(term) || 
      (e.country && e.country.toLowerCase().includes(term)) || 
      e.region.toLowerCase().includes(term) ||
      (e.aliases && e.aliases.some(a => a.toLowerCase().includes(term)))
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
             <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter text-white leading-none">Discovery Workbench.</h1>
             <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl">
               A cinematic playground for bridging the gap between "Date Finding" and "Story Exploring." 
               No broken images. No static results.
             </p>
          </div>

          {/* STRATEGY SELECTOR */}
          <div className="flex flex-wrap gap-4 border-b border-white/5 pb-8">
             {[
               { id: 'all', label: 'Overview', icon: LayoutGrid },
               { id: '1', label: '1. Spotlight', icon: Sparkles },
               { id: '2', label: '2. Radar', icon: Info },
               { id: '3', label: '3. Geographic Mosaic', icon: Globe },
               { id: '4', label: '4. Semantic Ask', icon: MessageSquare }
             ].map(s => (
               <button 
                 key={s.id}
                 onClick={() => setActiveStrategy(s.id)}
                 className={cn(
                   "flex items-center gap-2 px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all shadow-lg active:scale-95",
                   activeStrategy === s.id ? "bg-[#E8A33D] text-[#0F1428] border-[#E8A33D]" : "border-white/10 text-[#6E7495] hover:text-white hover:border-white/20"
                 )}
               >
                 <s.icon className="w-3.5 h-3.5" /> {s.label}
               </button>
             ))}
          </div>

          {/* WORKBENCH CONTAINER */}
          <div className="bg-[#171D3A] border border-white/5 p-8 md:p-12 rounded-[48px] shadow-3xl space-y-16">
             
             {/* THE SEARCH INTERFACE */}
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
                   {['India', 'Japan', 'Onam', 'Diwali'].map(t => (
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

             <div className="h-px bg-white/5 w-24 mx-auto" />

             {/* STRATEGY 1: NARRATIVE SPOTLIGHT */}
             {(activeStrategy === 'all' || activeStrategy === '1') && results.length > 0 && (
               <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-left space-y-1">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Strategy 1 Match</span>
                     <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Narrative Spotlight</h3>
                  </div>
                  <Card className="bg-[#0F1428] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none relative group">
                     <div className="flex flex-col lg:flex-row items-stretch">
                        <div className="lg:w-[45%] relative min-h-[380px]">
                           <Image 
                             src={`https://picsum.photos/seed/${results[0].name.replace(/\s+/g, '-')}/1200/800`} 
                             fill 
                             className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                             alt={results[0].name}
                           />
                           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0F1428]/80" />
                           <div className="absolute inset-0 bg-gradient-to-t from-[#0F1428] via-transparent to-transparent lg:hidden" />
                        </div>
                        <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10 relative z-10">
                           <div className="space-y-6">
                              <div className="flex flex-wrap items-center gap-3">
                                 <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Direct Match</Badge>
                                 <span className="text-[9px] font-bold text-[#6E7495] uppercase tracking-[0.2em] font-mono">{results[0].date}</span>
                              </div>
                              <h3 className="text-4xl md:text-7xl font-headline font-bold text-white tracking-tighter leading-none">{results[0].name}</h3>
                              <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium line-clamp-3">{results[0].description}</p>
                           </div>
                           <div className="pt-8 border-t border-white/5">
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
             )}

             {/* STRATEGY 2: UPCOMING RADAR */}
             {(activeStrategy === 'all' || activeStrategy === '2') && !searchQuery && (
               <div className="space-y-8 animate-in fade-in duration-500">
                  <div className="text-left space-y-1">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">Strategy 2</span>
                     <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Upcoming Radar</h3>
                  </div>
                  <Carousel 
                    opts={{ align: "start", loop: true }}
                    plugins={[Autoplay({ delay: 4000 })]}
                    className="w-full"
                  >
                     <CarouselContent className="-ml-4">
                        {allEvents.slice(0, 6).map((f, i) => (
                           <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                              <Card className="bg-[#0F1428] border-white/10 rounded-[32px] overflow-hidden text-left hover:border-[#E8A33D]/30 transition-all group h-full flex flex-col shadow-2xl">
                                 <div className="relative h-44 w-full bg-secondary/30">
                                    <Image src={`https://picsum.photos/seed/${f.slug || i}/600/400`} fill className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" alt={f.name} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1428] to-transparent" />
                                 </div>
                                 <CardContent className="p-8 space-y-4 flex-1">
                                    <div className="space-y-1">
                                       <p className="text-[10px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest">{f.date}</p>
                                       <h4 className="text-xl font-bold text-white group-hover:text-[#E8A33D] transition-colors">{f.name}</h4>
                                    </div>
                                    <p className="text-sm text-[#9AA1C0] font-medium line-clamp-2 leading-relaxed">{f.description}</p>
                                    <div className="pt-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                       Explore Story <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                 </CardContent>
                              </Card>
                           </CarouselItem>
                        ))}
                     </CarouselContent>
                  </Carousel>
               </div>
             )}

             {/* STRATEGY 3: GEOGRAPHIC MOSAIC */}
             {(activeStrategy === 'all' || activeStrategy === '3') && !searchQuery && (
                <div className="space-y-8 animate-in fade-in duration-700">
                  <div className="text-left space-y-1">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#E94368]">Strategy 3</span>
                     <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Geographic Mosaic</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     {[
                       { cc: 'IN', n: 'India', s: 'The Heartland' },
                       { cc: 'JP', n: 'Japan', s: 'The Rituals' },
                       { cc: 'TH', n: 'Thailand', s: 'The Festivals' },
                       { cc: 'FR', n: 'France', s: 'The Heritage' }
                     ].map(c => (
                        <Card key={c.cc} className="bg-[#0F1428] border-white/5 rounded-[32px] overflow-hidden group cursor-pointer hover:border-[#E8A33D]/40 transition-all aspect-square relative shadow-2xl">
                           <div className="absolute inset-0 z-0">
                              <Image 
                                 src={`https://picsum.photos/seed/geo-${c.cc}/600/600`} 
                                 fill 
                                 className="object-cover opacity-30 grayscale-[40%] group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                                 alt={c.n} 
                              />
                           </div>
                           <div className="absolute inset-0 bg-gradient-to-t from-[#0F1428] via-[#0F1428]/40 to-transparent" />
                           <div className="absolute bottom-8 left-8 text-left z-10 space-y-1">
                              <span className="text-[9px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.4em]">{c.cc}</span>
                              <h4 className="text-2xl font-headline font-bold text-white leading-tight">{c.n}</h4>
                              <p className="text-[10px] text-[#9AA1C0] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">{c.s}</p>
                           </div>
                        </Card>
                     ))}
                  </div>
                </div>
             )}

             {/* STRATEGY 4: SEMANTIC ASK */}
             {(activeStrategy === 'all' || activeStrategy === '4') && (
                <div className="space-y-8 animate-in fade-in duration-700">
                  <div className="text-left space-y-1">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-purple-400">Strategy 4</span>
                     <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Semantic "Ask Utsavs"</h3>
                  </div>
                  <div className="bg-[#0F1428] border border-white/5 p-12 rounded-[56px] text-center space-y-10 relative overflow-hidden shadow-2xl">
                     <div className="absolute -top-12 -right-12 w-[400px] h-[400px] bg-purple-500/5 blur-[120px]" />
                     <div className="max-w-2xl mx-auto space-y-10 relative z-10">
                        <div className="w-16 h-16 bg-purple-400/10 rounded-3xl flex items-center justify-center text-purple-400 border border-purple-400/20 mx-auto shadow-inner">
                           <MessageSquare className="w-8 h-8" />
                        </div>
                        <div className="space-y-4">
                           <h4 className="text-3xl font-serif font-bold text-white">Ask anything about global culture.</h4>
                           <p className="text-sm text-[#9AA1C0] max-w-lg mx-auto leading-relaxed">Our semantic index connects human questions to historical facts and rituals.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                           {[
                             "When's the best time to visit Tokyo?",
                             "Why do we light lamps on Diwali?",
                             "Is there a harvest festival in Japan?",
                             "How is Christmas celebrated in India?"
                           ].map(q => (
                             <button 
                               key={q} 
                               onClick={() => setSearchQuery(q)} 
                               className="p-5 bg-white/5 border border-white/5 rounded-2xl text-xs font-bold text-[#9AA1C0] hover:bg-white/10 hover:text-white transition-all shadow-sm flex items-center justify-between group"
                             >
                                {q}
                                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0" />
                             </button>
                           ))}
                        </div>
                     </div>
                  </div>
                </div>
             )}

          </div>

          {/* FINAL FOOTNOTE */}
          <div className="text-center space-y-10 py-20 border-t border-white/5">
             <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-2xl md:text-5xl font-headline font-bold italic text-white tracking-tighter leading-tight">"Finding" into "Exploring".</h2>
                <p className="text-lg text-[#6E7495] max-w-2xl mx-auto font-medium">
                  This functional workbench demonstrates how multiple discovery paths can coexist. 
                  Users can search for precision data, follow a geographic trail, or ask narrative questions.
                </p>
             </div>
             <div className="flex flex-wrap items-center justify-center gap-4">
                {['Strategy 1: Spotlight', 'Strategy 2: Radar', 'Strategy 3: Mosaic', 'Strategy 4: Semantic'].map(tag => (
                   <span key={tag} className="px-5 py-2.5 rounded-full border border-white/10 text-[10px] font-bold text-[#9AA1C0] uppercase tracking-widest bg-white/[0.01]">{tag}</span>
                ))}
             </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

