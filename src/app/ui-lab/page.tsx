'use client';

import React from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ShieldCheck, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Info,
  Calendar,
  Zap,
  Globe
} from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

export default function UiLabPage() {
  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl space-y-32">
          
          {/* INTRO */}
          <div className="max-w-3xl space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#E8A33D] animate-pulse"></div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#E8A33D]">Design Lab · Idea 3</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter leading-[0.95]">
              Editorial Card <br /> Prototypes.
            </h1>
            <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
              Transitioning from "Web backgrounds" to "Structured Records." 
              High-impact imagery meets deterministic data in a framed, performance-optimized layout.
            </p>
          </div>

          {/* OPTION 1: THE FEATURE CARD */}
          <section className="space-y-10">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
               <h2 className="text-2xl font-headline font-bold italic">01. The Wide Feature</h2>
               <span className="text-[10px] font-mono text-[#6E7495] uppercase font-bold tracking-widest">Type: Header Module</span>
            </div>
            
            <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none">
               <div className="flex flex-col lg:flex-row items-stretch">
                  <div className="lg:w-[45%] relative min-h-[400px]">
                     <Image 
                        src={placeholderImages.diwali.url} 
                        fill 
                        className="object-cover" 
                        alt="Diwali"
                        data-ai-hint="lakshmi ganesh puja"
                     />
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                  </div>
                  <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                     <div className="space-y-6">
                        <div className="flex flex-wrap gap-3">
                           <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">National Holiday</Badge>
                           <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar · 2026</Badge>
                        </div>
                        <h3 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-white">Diwali</h3>
                        <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                           The Festival of Lights. In 2026, the national observance falls on 8 November. Expect a 4-day bridge effect across most corporate and government jurisdictions.
                        </p>
                     </div>
                     
                     <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <ShieldCheck className="w-5 h-5 text-[#4FD1C5]" />
                           <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">Verified Source Attached</span>
                        </div>
                        <Button variant="ghost" className="text-white uppercase font-bold text-[10px] tracking-widest hover:bg-white/5">
                           View Full Intelligence <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                     </div>
                  </div>
               </div>
            </Card>
          </section>

          {/* OPTION 2: THE BENTO GRID (TECHNICAL) */}
          <section className="space-y-10">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
               <h2 className="text-2xl font-headline font-bold italic">02. The Bento Intelligence Hub</h2>
               <span className="text-[10px] font-mono text-[#6E7495] uppercase font-bold tracking-widest">Type: Data Explorer</span>
            </div>

            <div className="grid md:grid-cols-12 gap-4">
               {/* Main Narrative */}
               <Card className="md:col-span-8 bg-[#171D3A] border-white/5 rounded-[32px] p-10 flex flex-col justify-between text-left">
                  <div className="space-y-8">
                     <span className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-[#E8A33D]">THE CONTEXT</span>
                     <h3 className="text-3xl md:text-4xl font-headline font-bold text-white leading-tight">A holiday for one traveler is a closed office for another.</h3>
                     <p className="text-[#9AA1C0] font-medium leading-relaxed">
                        Diwali marks the spiritual victory of light over darkness. Operationally, it triggers a mandatory commercial shutdown in 24 out of 28 Indian states.
                     </p>
                  </div>
                  <div className="pt-10">
                     <Button className="bg-white text-black font-bold h-12 px-8 rounded-full uppercase tracking-widest text-[10px]">Read Case Study</Button>
                  </div>
               </Card>

               {/* Precision Stats */}
               <Card className="md:col-span-4 bg-[#1E2650] border-white/5 rounded-[32px] p-10 space-y-8 text-left">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">METRICS</span>
                  <div className="space-y-8">
                     <div className="space-y-1">
                        <b className="text-5xl font-headline text-[#4FD1C5]">92</b>
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Jurisdictions</p>
                     </div>
                     <div className="space-y-1">
                        <b className="text-5xl font-headline text-[#F0C888]">100%</b>
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Verification</p>
                     </div>
                  </div>
               </Card>

               {/* Impact Map (Mock) */}
               <Card className="md:col-span-12 bg-white/5 border border-dashed border-white/10 rounded-[32px] p-8">
                  <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-hide">
                     {['Mumbai', 'Delhi', 'Bangalore', 'London', 'Singapore', 'Dubai'].map(city => (
                        <div key={city} className="flex items-center gap-3 shrink-0">
                           <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                           <span className="text-[11px] font-bold uppercase tracking-widest">{city}</span>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
          </section>

          {/* OPTION 3: THE VERTICAL CARD (MAGAZINE STYLE) */}
          <section className="space-y-10">
             <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
               <h2 className="text-2xl font-headline font-bold italic">03. The Compact Record</h2>
               <span className="text-[10px] font-mono text-[#6E7495] uppercase font-bold tracking-widest">Type: Directory Item</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { name: 'Ganesh Chaturthi', date: 'Sep 15', img: placeholderImages.ganeshChaturthi, color: '#E8A33D' },
                 { name: 'Janmashtami', date: 'Sep 04', img: placeholderImages.janmashtami, color: '#4FD1C5' },
                 { name: 'Holi', date: 'Mar 04', img: placeholderImages.holi, color: '#E94368' }
               ].map((item, i) => (
                 <Card key={i} className="group bg-[#171D3A] border-white/5 rounded-[32px] overflow-hidden hover:scale-[1.02] transition-all duration-500 text-left border-none shadow-xl">
                    <div className="relative aspect-[4/3] w-full">
                       <Image 
                         src={item.img.url} 
                         fill 
                         className="object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700" 
                         alt={item.name}
                         data-ai-hint={item.img.hint}
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#171D3A] to-transparent" />
                    </div>
                    <CardContent className="p-8 space-y-6 -mt-12 relative z-10">
                       <div className="space-y-2">
                          <div className="flex items-center gap-2">
                             <span className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-[0.2em]">{item.date} · 2026</span>
                          </div>
                          <h4 className="text-3xl font-headline font-bold text-white group-hover:text-[#E8A33D] transition-colors">{item.name}</h4>
                       </div>
                       <p className="text-sm text-[#9AA1C0] leading-relaxed line-clamp-2">
                          High precision operational signals for the {item.name} observance window.
                       </p>
                       <div className="pt-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">
                          Check Intelligence <ArrowRight className="w-3.5 h-3.5" />
                       </div>
                    </CardContent>
                 </Card>
               ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
