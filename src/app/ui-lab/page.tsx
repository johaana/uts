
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
  Share2,
  BookOpen,
  Palette as PaletteIcon,
  FileText
} from 'lucide-react';
import Image from 'next/image';
import placeholderImagesRaw from '@/app/lib/placeholder-images.json';
import { cn } from '@/lib/utils';
import Link from 'next/link';

// Safety wrapper for JSON data
const placeholderImages = placeholderImagesRaw as Record<string, { url: string; hint: string }>;

export default function UiLabPage() {
  const [activeTab, setActiveTab] = useState<'look' | 'logic' | 'sharing' | 'stories'>('stories');

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl space-y-20">
          
          {/* INTRO */}
          <div className="max-w-3xl space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#4FD1C5] animate-pulse"></div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">Operational UI · V4.1</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter leading-[0.95]">
              Design & <br /> Logic Bridge.
            </h1>
            <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
              Refining the interaction between our **Data Hub** and **Cultural Library**. 
              Hybrid lead stories, active linking, and absolute image integrity.
            </p>
          </div>

          {/* TABS */}
          <div className="flex bg-[#171D3A] p-1 rounded-xl w-fit border border-white/5 overflow-x-auto max-w-full">
            {[
              { id: 'stories', label: 'Magazine Grid', icon: BookOpen },
              { id: 'look', label: 'The Record Look', icon: PaletteIcon },
              { id: 'logic', label: 'Logic Bridges', icon: Zap },
              { id: 'sharing', label: 'Image Integrity', icon: Share2 }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={cn(
                  "flex items-center gap-2 px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                  activeTab === t.id ? "bg-[#E8A33D] text-[#0F1428]" : "text-[#9AA1C0] hover:text-white"
                )}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          {/* 00. MAGAZINE GRID */}
          {activeTab === 'stories' && (
            <section className="space-y-20 animate-in fade-in duration-700">
               {/* HYBRID LEAD STORY (OPTION 3) */}
               <div className="space-y-8">
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#E8A33D]">DYNAMIC LEAD · NEXT 7 DAYS</span>
                     <div className="h-px flex-1 bg-white/5"></div>
                  </div>
                  
                  <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none group cursor-pointer hover:shadow-gold-soft/5 transition-all duration-500">
                    <div className="flex flex-col lg:flex-row items-stretch">
                        <div className="lg:w-[60%] relative min-h-[400px] overflow-hidden">
                            <Image 
                                src={placeholderImages.diwali?.url || "/placeholder.jpg"} 
                                fill 
                                className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                                alt="Diwali"
                                data-ai-hint="lakshmi ganesh puja"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/40" />
                        </div>
                        <div className="lg:w-[40%] p-10 md:p-12 flex flex-col justify-center space-y-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                   <div className="w-1.5 h-1.5 rounded-full bg-[#E8A33D] animate-pulse"></div>
                                   <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#E8A33D]">Major Event Detected</span>
                                </div>
                                <h3 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-white leading-tight">Diwali: The Festival of Lights</h3>
                                <p className="text-base text-[#9AA1C0] leading-relaxed font-medium">
                                    The definitive manual on the spiritual triumph of light. Sourced rituals, authentic recipes, and regional date variations.
                                </p>
                            </div>
                            <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-[10px] font-bold text-[#E8A33D] uppercase tracking-[0.2em]">
                                Explore Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                  </Card>
               </div>

               {/* NATIONAL INDEX */}
               <div className="space-y-10">
                  <div className="flex flex-col items-start gap-2">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#4FD1C5]">INDIAN ORIGINS</span>
                     <h2 className="text-3xl font-headline font-bold">The National Index</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {[
                        { title: "Holi", cat: "Spring Festival", img: placeholderImages.holi?.url, hint: "holi celebration" },
                        { title: "Onam", cat: "Harvest Festival", img: placeholderImages.onam?.url, hint: "onam feast" },
                        { title: "Ganesh Chaturthi", cat: "Public Holiday", img: placeholderImages.ganeshChaturthi?.url, hint: "ganesha idol" }
                     ].map((item, idx) => (
                        <Card key={idx} className="bg-[#171D3A] border-white/5 rounded-[32px] overflow-hidden group hover:border-[#4FD1C5]/30 transition-all duration-500 shadow-xl text-left border-none">
                           <div className="relative aspect-[16/10] overflow-hidden">
                              {item.img && <Image src={item.img} fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt={item.title} data-ai-hint={item.hint} />}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#171D3A] via-transparent to-transparent" />
                           </div>
                           <CardContent className="p-8 space-y-4 pt-0">
                              <div className="space-y-1">
                                 <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#4FD1C5]">{item.cat}</span>
                                 <h4 className="text-2xl font-headline font-bold text-white group-hover:text-[#E8A33D] transition-colors">{item.title}</h4>
                              </div>
                              <div className="pt-4 flex items-center gap-2 text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                                 Explore Guide <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                              </div>
                           </CardContent>
                        </Card>
                     ))}
                  </div>
               </div>

               {/* INTERNATIONAL SPECIALS */}
               <div className="space-y-10">
                  <div className="flex flex-col items-start gap-2">
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#E8A33D]">GLOBAL IMPACTS</span>
                     <h2 className="text-3xl font-headline font-bold">International Specials</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {[
                        { title: "Carnival", loc: "Rio · Brazil", img: placeholderImages.carnival?.url, hint: "brazil carnival" },
                        { title: "Oktoberfest", loc: "Munich · Germany", img: placeholderImages.oktoberfest?.url, hint: "beer festival" }
                     ].map((item, idx) => (
                        <Card key={idx} className="bg-[#171D3A] border-white/5 rounded-[32px] overflow-hidden group hover:border-[#E8A33D]/30 transition-all duration-500 shadow-xl text-left border-none">
                           <div className="flex items-stretch h-full">
                              <div className="w-[40%] relative min-h-[200px]">
                                 {item.img && <Image src={item.img} fill className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" alt={item.title} data-ai-hint={item.hint} />}
                                 <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#171D3A]/20" />
                              </div>
                              <div className="w-[60%] p-8 flex flex-col justify-center space-y-3">
                                 <div className="space-y-1">
                                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#9AA1C0]">{item.loc}</span>
                                    <h4 className="text-2xl font-headline font-bold text-white">{item.title}</h4>
                                 </div>
                                 <div className="pt-2 flex items-center gap-2 text-[9px] font-bold text-[#E8A33D] uppercase tracking-[0.2em]">
                                    Explore Guide <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                 </div>
                              </div>
                           </div>
                        </Card>
                     ))}
                  </div>
               </div>
            </section>
          )}

          {/* 01. THE LOOK */}
          {activeTab === 'look' && (
            <section className="space-y-12 animate-in fade-in duration-700">
               <div className="space-y-2 text-left">
                  <h2 className="text-2xl font-headline font-bold">Contrast & Depth</h2>
                  <p className="text-sm text-[#9AA1C0]">We use nested background layers and precision borders to ensure records "pop" against the deep Ink.</p>
               </div>
               
               <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none">
                  <div className="flex flex-col lg:flex-row items-stretch">
                     <div className="lg:w-[45%] relative min-h-[400px]">
                        <Image 
                           src={placeholderImages.diwali?.url || "/placeholder.jpg"} 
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
                              <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                           </div>
                           <h3 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-white">Diwali</h3>
                           <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                              High-precision operational signals for the national observance. 
                              Expect a mandatory commercial shutdown across multiple jurisdictions.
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
                  <h2 className="text-2xl font-headline font-bold">Logic Bridges</h2>
                  <p className="text-sm text-[#9AA1C0]">The feed automatically detects if a record exists in our library. "Diwali" is a link; "Bank Holiday" is raw data.</p>
               </div>

               <div className="bg-[#171D3A] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                  <div className="p-8 border-b border-white/5 bg-white/5 flex items-center gap-3">
                     <Zap className="w-4 h-4 text-[#4FD1C5]" />
                     <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em]">Live Signal Feed</span>
                  </div>
                  <div className="divide-y divide-white/5 text-left">
                     {[
                        { name: "Diwali (Lakshmi Puja)", hasStory: true, note: "Link active: Story exists in library" },
                        { name: "RBI Bank Holiday (Maharashtra)", hasStory: false, note: "Static: Pure operational intelligence" },
                        { name: "The 9 Avatars of Durga", isBlog: true, hasStory: true, note: "Link active: Journal entry" }
                     ].map((item, idx) => (
                        <div key={item.name} className="p-8 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
                           <div className="space-y-1">
                              <span className="text-2xl font-bold font-headline text-white/90">
                                 {item.name}
                              </span>
                              <p className="text-[10px] font-mono font-bold uppercase text-[#6E7495] tracking-widest">{item.note}</p>
                           </div>
                           {item.hasStory && (
                              <button className="flex items-center gap-2 text-[10px] font-bold text-[#E8A33D] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                                 {item.isBlog ? "Read the Story" : "Explore Guide"} <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                           )}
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
                  <p className="text-sm text-[#9AA1C0]">Previews pull the primary image **directly from our verified registry**. No random internet scraping.</p>
               </div>

               <div className="grid md:grid-cols-2 gap-8">
                  {/* Share Source */}
                  <Card className="bg-[#171D3A] border-white/5 p-10 text-left space-y-8">
                     <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-[#E8A33D]">REGISTRY SOURCE</span>
                        <Badge variant="outline" className="text-[9px] border-green-500/30 text-green-500">INTERNAL ASSET</Badge>
                     </div>
                     <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10">
                        <Image src="https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg" fill className="object-cover" alt="Modak" data-ai-hint="steamed dumplings" />
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-2xl font-bold font-headline">Modak Recipe</h4>
                        <p className="text-[10px] font-mono text-[#6E7495] uppercase tracking-widest">Asset: modak_editorial_hero.jpg</p>
                     </div>
                  </Card>

                  {/* Social Preview */}
                  <Card className="bg-white text-black p-10 text-left flex flex-col justify-center">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 mb-8">Social Platform Preview</span>
                     <div className="border rounded-xl overflow-hidden shadow-lg bg-[#f2f2f2]">
                        <div className="relative aspect-[1.91/1] w-full">
                           <Image src="https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg" fill className="object-cover" alt="Modak" data-ai-hint="steamed dumplings" />
                        </div>
                        <div className="p-4 space-y-1">
                           <p className="text-[10px] text-gray-500 uppercase font-bold font-mono">UTSAVS.COM</p>
                           <p className="text-lg font-bold font-headline leading-tight">Modak: The Story Behind the Sacred Dumpling</p>
                           <p className="text-xs text-gray-600 line-clamp-1 font-medium">Discover the authentic recipe for Lord Ganesha's favorite treat.</p>
                        </div>
                     </div>
                     <p className="text-[10px] text-gray-400 mt-8 italic text-center">Correct Mapping: Shared Image matches Registry Image perfectly.</p>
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
