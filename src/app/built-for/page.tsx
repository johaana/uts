"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plane, 
  Globe, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
  GraduationCap,
  Users
} from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { verifiedCountryCount } from '@/lib/operational/visibility';

export default function BuiltForPage() {
  const [vCount, setVCount] = useState(0);

  useEffect(() => {
    fetch('/api/v1/intelligence/public')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setVCount(verifiedCountryCount(data.rules));
        }
      })
      .catch(() => {
        setVCount(9); // Fallback to pilot baseline
      });
  }, []);

  const useCases = [
    {
      title: "Leisure Travel",
      subtitle: "When to go",
      icon: Plane,
      img: placeholderImages.travelerHero,
      description: "Understand the cultural intensity and operational state of your destination. Flag festivals that drive high-density migration or unexpected closures.",
      impact: "A holiday is a signal for crowds and immersion, not just a day off.",
      theme: "from-blue-500/10 to-transparent",
      iconColor: "text-blue-400"
    },
    {
      title: "Education Partners",
      subtitle: "When to arrive",
      icon: GraduationCap,
      img: placeholderImages.studentHero,
      description: "Put institutional calendars and arrival timing around your dates. Align visa interviews and orientation with verified host-country intelligence.",
      impact: "A holiday can mean a university admissions office is offline for 48 hours.",
      theme: "from-purple-500/10 to-transparent",
      iconColor: "text-purple-400"
    },
    {
      title: "Global HR & Fintech",
      subtitle: "When to operate",
      icon: Building2,
      img: placeholderImages.corporateHero,
      description: "Manage global workforce calendars with precision. Identify local regional holidays that affect payroll, meetings, and office availability.",
      impact: "A holiday means cross-border settlement latency and modified office hours.",
      theme: "from-gold/10 to-transparent",
      iconColor: "text-gold"
    }
  ];

  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).$crisp) {
      (window as any).$crisp.push(['do', 'chat:open']);
    }
  };

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-12 md:py-24">
        <div className="container mx-auto px-6 text-left">
          <div className="max-w-6xl mx-auto space-y-24">
            
            <div className="space-y-6 max-w-3xl">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#4FD1C5] fill-current" />
                <span className="text-[12px] font-mono font-bold text-[#4FD1C5] tracking-[0.3em] uppercase">Solution Scopes</span>
              </div>
              <h1 className="text-4xl md:text-8xl font-headline font-medium leading-[0.95] tracking-tighter text-left">
                One date.<br/>Different consequences.
              </h1>
              <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium text-left max-w-2xl">
                Utsavs provides the multi-layered intelligence needed to navigate complex global calendars. Our verification engine currently covers {vCount} jurisdictions with high-fidelity records.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {useCases.map((uc, i) => (
                <Card key={i} className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all shadow-xl text-left flex flex-col">
                  <div className={`relative h-44 w-full flex items-center justify-center overflow-hidden shrink-0`}>
                    <Image 
                      src={uc.img.url} 
                      fill 
                      className="object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700 opacity-60" 
                      alt={uc.title}
                      data-ai-hint={uc.img.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171D3A] via-[#171D3A]/20 to-transparent" />
                    <uc.icon className={`absolute w-12 h-12 ${uc.iconColor} drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]`} />
                  </div>
                  
                  <CardContent className="p-8 space-y-6 pt-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40">
                          <uc.icon className="w-6 h-6" />
                        </div>
                        <div className="text-right">
                           <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">{uc.subtitle}</span>
                           <h3 className="text-2xl font-headline font-medium mt-1">{uc.title}</h3>
                        </div>
                      </div>
                      <p className="text-base text-[#F4F1E8]/80 font-medium leading-relaxed">
                        {uc.description}
                      </p>
                    </div>
                    <div className="p-4 bg-white/5 border-l-2 border-[#4FD1C5] rounded-r-lg mt-auto">
                       <p className="text-xs text-[#4FD1C5] italic font-medium">"{uc.impact}"</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* TRUST SECTION */}
            <div className="p-12 md:p-20 rounded-[48px] border-2 border-dashed border-white/10 bg-white/5 space-y-10 text-center max-w-5xl mx-auto">
                <div className="w-16 h-16 bg-[#E8A33D]/10 rounded-full flex items-center justify-center mx-auto">
                   <ShieldCheck className="w-8 h-8 text-[#E8A33D]" />
                </div>
                <div className="space-y-6 text-center">
                  <h2 className="text-3xl md:text-5xl font-headline font-medium tracking-tight">Source-backed intelligence.</h2>
                  <p className="text-lg md:text-xl text-[#9AA1C0] leading-relaxed max-w-3xl mx-auto font-medium">
                    Unlike generic AI, Utsavs uses a deterministic engine cross-checked by our research team. We independently verify institutional closures and government-declared dates for high-stakes operational risk assessment.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-8 pt-4">
                   {["Sourced", "Verified", "Institutional", "Policy-Aware"].map(tag => (
                     <div key={tag} className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#F4F1E8]">
                        <CheckCircle className="w-4 h-4 text-[#4FD1C5]" /> {tag}
                     </div>
                   ))}
                </div>
            </div>

            {/* BULK BUSINESS SECTION */}
            <section className="py-24 bg-white/5 rounded-[48px] p-12 md:p-20 border border-white/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#4FD1C5]/10 blur-[120px]"></div>
               <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-center relative z-10">
                  <div className="space-y-8 text-left max-w-3xl">
                     <div className="flex items-center gap-3 text-[#4FD1C5]">
                        <Users className="w-5 h-5" />
                        <span className="text-[12px] font-mono font-bold uppercase tracking-[0.4em]">Managed Accounts</span>
                     </div>
                     <h2 className="text-4xl md:text-7xl font-headline font-medium tracking-tight leading-none text-white">
                        Custom Group <br /> Protection.
                     </h2>
                     <p className="text-lg text-[#9AA1C0] leading-relaxed max-w-2xl font-medium">
                        For student cohorts, corporate retreats, and large travel groups, we provide a managed service pathway. We protect traveler privacy and handle your manifests internally to ensure the most competitive institutional rates.
                     </p>
                     <Button onClick={openChat} className="bg-[#4FD1C5] text-[#0F1428] font-bold px-10 h-14 rounded-2xl shadow-xl uppercase tracking-widest text-xs">
                        Request Group Quote
                     </Button>
                  </div>
                  <div className="space-y-4">
                     <div className="p-6 bg-[#0F1428] rounded-2xl border border-white/10 space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase text-[#6E7495]">
                           <span>Processing Mode</span>
                           <span className="text-green-500">Internal Desk</span>
                        </div>
                        <div className="h-px bg-white/5" />
                        <p className="text-xs text-[#9AA1C0]">Group manifests are manually reviewed by our distribution team. No customer data is shared with 3rd-party real-time APIs.</p>
                     </div>
                  </div>
               </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-24 border-t border-white/10 text-center space-y-12">
               <h2 className="text-4xl md:text-7xl font-headline font-medium tracking-tight text-center">Need a custom set?</h2>
               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Button onClick={openChat} className="bg-[#E8A33D] text-[#0F1428] font-bold px-12 h-16 rounded-full shadow-2xl transition-all hover:scale-105 uppercase tracking-widest text-xs">
                    Start Partner Chat <ArrowRight className="ml-2 w-5 h-5 text-[#0F1428]" />
                  </Button>
                  <Button asChild variant="ghost" className="px-10 h-16 font-bold border border-white/10 rounded-full hover:bg-white/5 transition-colors text-white uppercase text-xs tracking-widest">
                    <Link href="/partners">
                      Partner Benefits →
                    </Link>
                  </Button>
               </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
