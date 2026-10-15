'use client';

import React, { useState } from 'react';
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
  Globe,
  Link as LinkIcon,
  Share2
} from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function UiLabPage() {
  const [activeTab, setActiveTab] = useState<'look' | 'logic' | 'sharing'>('look');

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl space-y-20">
          
          {/* INTRO */}
          <div className="max-w-3xl space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#4FD1C5] animate-pulse"></div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">Operational UI · V4.0</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter leading-[0.95]">
              The Record <br /> Aesthetic.
            </h1>
            <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
              Solving the "dullness" of dark mode by treating content as high-value data objects. 
              High-contrast framing, purposeful typography, and integrated intelligence bridges.
            </p>
          </div>

          {/* TABS */}
          <div className="flex bg-[#171D3A] p-1 rounded-xl w-fit border border-white/5">
            {[
              { id: 'look', label: '1. The Look', icon: PaletteIcon },
              { id: 'logic', label: '2. Smart Linking', icon: LinkIcon },
              { id: 'sharing', label: '3. Image Integrity', icon: Share2 }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={cn(
                  "flex items-center gap-2 px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                  activeTab === t.id ? "bg-[#E8A33D] text-[#0F1428]" : "text-[#9AA1C0] hover:text-white"
                )}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          {/* 01. THE LOOK */}
          {activeTab === 'look' && (
            <section className="space-y-12 animate-in fade-in duration-700">
               <div className="space-y-2 text-left">
                  <h2 className="text-2xl font-headline font-bold">Contrast & Depth</h2>
                  <p className="text-sm text-[#9AA1C0]">We use secondary background layers and precision borders to ensure records "pop" against the deep Ink.</p>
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
                        {/* THE GRADIENT: Moves from image to dark panel seamlessly */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                     </div>
                     <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                        <div className="space-y-6">
                           <div className="flex flex-wrap gap-3">
                              <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">National Holiday</Badge>
                              <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                           </div>
                           <h3 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-white">Diwali</h3>
                           <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                              High-precision operational signals for the national observance. 
                              Expect a mandatory commercial shutdown across 24 jurisdictions.
                           </p>
                        </div>
                        
                        <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <ShieldCheck className="w-5 h-5 text-[#4FD1C5]" />
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">Source Verified</span>
                           </div>
                           <Button variant="ghost" className="text-white uppercase font-bold text-[10px] tracking-widest hover:bg-white/5">
                              Open Intelligence <ArrowRight className="ml-2 w-4 h-4" />
                           </Button>
                        </div>
                     </div>
                  </div>
               </Card>
            </section>
          )}

          {/* 02. LOGIC: SMART LINKING */}
          {activeTab === 'logic' && (
            <section className="space-y-12 animate-in fade-in duration-700">
               <div className="space-y-2 text-left">
                  <h2 className="text-2xl font-headline font-bold">Dynamic Intelligence Bridges</h2>
                  <p className="text-sm text-[#9AA1C0]">The feed automatically detects if a record exists in our library. "Diwali" is a link; "Bank Holiday" is data.</p>
               </div>

               <div className="bg-[#171D3A] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                  <div className="p-8 border-b border-white/5 bg-white/5 flex items-center gap-3">
                     <Zap className="w-4 h-4 text-[#4FD1C5]" />
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em]">Live Signal Feed</span>
                  </div>
                  <div className="divide-y divide-white/5 text-left">
                     {[
                        { name: "Diwali (Lakshmi Puja)", hasStory: true, note: "Clickable: Linked to cultural directory" },
                        { name: "RBI Bank Holiday (Maharashtra)", hasStory: false, note: "Static: Pure operational intelligence" },
                        { name: "Janmashtami", hasStory: true, note: "Clickable: Linked to cultural directory" }
                     ].map((item, idx) => (
                        <div key={idx} className="p-8 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
                           <div className="space-y-1">
                              {item.hasStory ? (
                                 <Link href="#" className="text-2xl font-bold font-headline text-[#E8A33D] hover:underline decoration-[#E8A33D]/30 underline-offset-8">
                                    {item.name}
                                 </Link>
                              ) : (
                                 <span className="text-2xl font-bold font-headline text-white/90">
                                    {item.name}
                                 </span>
                              )}
                              <p className="text-[10px] font-mono font-bold uppercase text-[#6E7495] tracking-widest">{item.note}</p>
                           </div>
                           {item.hasStory && <ArrowRight className="w-5 h-5 text-[#E8A33D] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />}
                        </div>
                     ))}
                  </div>
               </div>
            </section>
          )}

          {/* 03. SHARING: IMAGE INTEGRITY */}
          {activeTab === 'sharing' && (
            <section className="space-y-12 animate-in fade-in duration-700">
               <div className="space-y-2 text-left">
                  <h2 className="text-2xl font-headline font-bold">Absolute Image Integrity</h2>
                  <p className="text-sm text-[#9AA1C0]">We ensure social platforms pull the specific dish or festival image, never a generic fallback.</p>
               </div>

               <div className="grid md:grid-cols-2 gap-8">
                  {/* Share Source */}
                  <Card className="bg-[#171D3A] border-white/5 p-10 text-left space-y-8">
                     <span className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-[#E8A33D]">PAGE DATA</span>
                     <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10">
                        <Image src="https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg" fill className="object-cover" alt="Modak" data-ai-hint="steamed dumplings" />
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-2xl font-bold">Modak Recipe</h4>
                        <p className="text-sm font-mono text-[#6E7495]">Image: modak_hero_authoritative.jpg</p>
                     </div>
                  </Card>

                  {/* Social Preview */}
                  <Card className="bg-white text-black p-10 text-left flex flex-col justify-center">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 mb-8">WhatsApp / Twitter Preview</span>
                     <div className="border rounded-xl overflow-hidden shadow-lg bg-[#f2f2f2]">
                        <div className="relative aspect-[1.91/1] w-full">
                           <Image src="https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg" fill className="object-cover" alt="Modak" data-ai-hint="steamed dumplings" />
                        </div>
                        <div className="p-4 space-y-1">
                           <p className="text-[10px] text-gray-500 uppercase font-bold">UTSAVS.COM</p>
                           <p className="text-lg font-bold leading-tight">Modak: The Story Behind the Sacred Dumpling</p>
                           <p className="text-xs text-gray-600 line-clamp-1">Discover the authentic recipe for Lord Ganesha's favorite treat.</p>
                        </div>
                     </div>
                     <p className="text-[10px] text-gray-400 mt-8 italic text-center">Correct Mapping: Page Image matches Social Card Image perfectly.</p>
                  </Card>
               </div>
            </section>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

function PaletteIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.5 2-1.2l.6-1.3c.4-.7 1.2-1.1 2.1-1.1 1.1 0 2 .9 2 2v.1c1.8-1.7 3-4.2 3-6.5 0-5.5-4.5-10-10-10Z"/>
    </svg>
  );
}
