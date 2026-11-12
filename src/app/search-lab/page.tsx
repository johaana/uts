'use client';

import React, { useState, useEffect } from 'react';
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
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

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
  const [isSpotlightVisible, setIsSpotlightVisible] = useState(true);

  // Strategy 2: Cycling Placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-6 space-y-32">
          
          {/* INTRO */}
          <div className="max-w-3xl text-left space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">UX PROTOTYPE LAB</span>
             </div>
             <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter">Search to Story.</h1>
             <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed">
               Exploring 6 strategies to transform date-finding into cultural discovery.
             </p>
          </div>

          {/* STRATEGY 2 & 6: THE SEARCH BAR */}
          <section className="space-y-8">
             <div className="text-left space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#6E7495]">Strategy 2 & 6</span>
                <h2 className="text-2xl font-bold">Curiosity-First Interface</h2>
             </div>
             
             <div className="relative max-w-2xl group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                <Input 
                  placeholder={PLACEHOLDERS[placeholderIndex]}
                  className="h-16 pl-14 pr-32 bg-[#171D3A] border-white/10 rounded-2xl shadow-2xl focus:ring-0 focus:border-[#E8A33D] text-lg text-white transition-all"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                   {/* Strategy 6: Curious Explorer */}
                   <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl text-[#6E7495] hover:text-[#4FD1C5] hover:bg-[#4FD1C5]/10">
                      <Sparkles className="w-5 h-5" />
                   </Button>
                   <Button className="bg-[#E8A33D] text-[#0F1428] px-5 py-2 rounded-xl font-bold text-xs uppercase tracking-widest">
                      Search
                   </Button>
                </div>
             </div>
             <p className="text-xs text-[#6E7495] italic">Note: The placeholder cycles to prompt cultural queries; the Sparkle icon triggers "Random Story" mode.</p>
          </section>

          {/* STRATEGY 1: THE SPOTLIGHT */}
          <section className="space-y-8">
             <div className="text-left space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#6E7495]">Strategy 1</span>
                <h2 className="text-2xl font-bold">Featured Narrative Spotlight</h2>
             </div>

             <Card className="bg-[#171D3A] border-white/10 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in zoom-in-95 duration-1000">
                <div className="flex flex-col lg:flex-row items-stretch">
                   <div className="lg:w-[40%] relative min-h-[300px]">
                      <Image 
                        src="https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg" 
                        fill 
                        className="object-cover" 
                        alt="Onam"
                        data-ai-hint="onam feast"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/40" />
                   </div>
                   <div className="lg:w-[60%] p-10 flex flex-col justify-center space-y-6">
                      <div className="space-y-2">
                         <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Best Match</Badge>
                         <h3 className="text-4xl font-headline font-bold text-white tracking-tighter leading-none">Onam</h3>
                         <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">The homecoming of a mythical king. Kerala's grandest festival of unity and harvest.</p>
                      </div>
                      <div className="pt-4 flex items-center gap-6">
                         <Button className="bg-[#E8A33D] text-[#0F1428] font-bold px-8 h-12 rounded-full uppercase text-xs tracking-widest">
                            Enter the Guide <ArrowRight className="ml-2 w-4 h-4" />
                         </Button>
                         <div className="flex items-center gap-2 text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">
                            <Calendar className="w-3.5 h-3.5" /> 26 Aug 2026
                         </div>
                      </div>
                   </div>
                </div>
             </Card>
          </section>

          {/* STRATEGY 3, 4 & 5: DUAL VIEW & BADGES */}
          <section className="space-y-12">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="text-left space-y-2">
                   <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#6E7495]">Strategy 3, 4 & 5</span>
                   <h2 className="text-2xl font-bold">Operational vs. Editorial Split</h2>
                   <p className="text-sm text-[#9AA1C0]">Resolving: <span className="text-white font-bold">"Victory of good over evil"</span></p>
                </div>
                
                {/* Strategy 3: Toggle */}
                <div className="flex bg-[#171D3A] p-1 rounded-full border border-white/5">
                   <button 
                     onClick={() => setActiveView('data')}
                     className={cn("px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all", activeView === 'data' ? "bg-white text-[#0F1428]" : "text-[#6E7495] hover:text-white")}
                   >
                     Data View
                   </button>
                   <button 
                     onClick={() => setActiveView('story')}
                     className={cn("px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all", activeView === 'story' ? "bg-white text-[#0F1428]" : "text-[#6E7495] hover:text-white")}
                   >
                     Story View
                   </button>
                </div>
             </div>

             <div className="space-y-4">
                {activeView === 'story' ? (
                  <div className="grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {[
                      { name: "Diwali", tag: "Story Available", icon: BookOpen, desc: "The ultimate triumph of light over darkness.", color: "text-[#E8A33D]", bg: "bg-[#E8A33D]/10" },
                      { name: "Dussehra", tag: "Includes Guide", icon: BookOpen, desc: "Victory of Lord Rama over the ten-headed Ravana.", color: "text-[#4FD1C5]", bg: "bg-[#4FD1C5]/10" },
                      { name: "Holi", tag: "Recipe Included", icon: Utensils, desc: "The exuberant spring celebration of devotion.", color: "text-purple-400", bg: "bg-purple-400/10" }
                    ].map((item, i) => (
                      <Card key={i} className="bg-[#171D3A] border-white/5 p-8 flex items-center justify-between group hover:border-white/20 transition-all cursor-pointer">
                         <div className="flex items-center gap-6">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", item.bg)}>
                               <item.icon className={cn("w-6 h-6", item.color)} />
                            </div>
                            <div className="space-y-1 text-left">
                               <div className="flex items-center gap-3">
                                  <h4 className="text-xl font-bold text-white">{item.name}</h4>
                                  <span className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 border border-white/10 rounded-sm text-[#6E7495]">{item.tag}</span>
                               </div>
                               <p className="text-sm text-[#9AA1C0] font-medium">{item.desc}</p>
                            </div>
                         </div>
                         <ArrowRight className="w-5 h-5 text-[#6E7495] group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#171D3A] rounded-[32px] overflow-hidden border border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                           <tr>
                              <th className="p-6">Event</th>
                              <th className="p-6">Date</th>
                              <th className="p-6">Status</th>
                              <th className="p-6 text-right">Action</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                           {[
                             { name: "Diwali", date: "8 Nov 2026", status: "Compulsory Closure" },
                             { name: "Dussehra", date: "20 Oct 2026", status: "Public Holiday" },
                             { name: "Holi", date: "4 Mar 2026", status: "Public Holiday" }
                           ].map((r, i) => (
                             <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                                <td className="p-6 font-bold text-white">{r.name}</td>
                                <td className="p-6 font-mono text-[#9AA1C0]">{r.date}</td>
                                <td className="p-6">
                                   <Badge variant="outline" className="text-[10px] text-red-400 border-red-500/20 bg-red-500/5">{r.status}</Badge>
                                </td>
                                <td className="p-6 text-right">
                                   <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">View Facts</Button>
                                </td>
                             </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
                )}
             </div>
          </section>

          {/* FINAL CTA */}
          <div className="text-center space-y-8 py-20 border-t border-white/5">
             <h2 className="text-2xl md:text-4xl font-headline font-bold italic text-[#9AA1C0]">Which strategy aligns with the Utsavs brand?</h2>
             <div className="flex flex-wrap justify-center gap-4">
                <Button className="bg-white text-[#0F1428] font-bold rounded-full px-8">Approve Strategy 1</Button>
                <Button variant="outline" className="border-white/10 text-white rounded-full px-8">Keep Reviewing</Button>
             </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
