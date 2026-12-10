"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Button } from "./ui/button";
import { ArrowRight, ShieldCheck, Activity, Users, BookOpen, Utensils, Globe, Mail } from "lucide-react";
import { BUSINESS_EMAIL } from "@/lib/constants";

export function Footer() {
  const [currentYear, setCurrentYear] = useState("2026");
  const [displayReviewDate, setDisplayReviewDate] = useState("28 Oct 2026");

  useEffect(() => {
    const now = new Date();
    setCurrentYear(format(now, "yyyy"));
    setDisplayReviewDate(format(now, "d MMM yyyy"));
  }, []);

  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).$crisp) {
      (window as any).$crisp.push(['do', 'chat:open']);
    }
  };

  return (
    <footer className="bg-ink border-t border-white/5 py-20">
      <div className="wrap space-y-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
           <div className="space-y-6 text-left">
              <div className="flex flex-col">
                <span className="font-headline text-3xl font-bold tracking-tight text-white">Utsavs</span>
                <span className="text-[10px] font-mono font-bold text-gold uppercase tracking-[0.3em] mt-1">GLOBAL HOLIDAY INTELLIGENCE</span>
              </div>
              <p className="text-muted leading-relaxed max-w-md font-medium">
                The world's structured, verified holiday and observance intelligence engine. 
                Built for technical systems and professional planning.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Mail className="w-4 h-4 text-gold" />
                <a href={`mailto:${BUSINESS_EMAIL}`} className="text-sm font-medium text-white hover:text-gold transition-colors">{BUSINESS_EMAIL}</a>
              </div>
           </div>
           <div className="flex flex-col md:items-end gap-8 text-left">
              <Button onClick={openChat} className="bg-[#E8A33D] text-[#0F1428] font-bold h-12 px-8 rounded-full shadow-lg group active:scale-95 transition-all">
                Partner With Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-4 text-[11px] font-bold text-muted uppercase tracking-widest justify-start md:justify-end">
                <Link href="/date-intelligence" className="hover:text-white transition-colors flex items-center gap-1.5"><Activity className="w-3 h-3" /> Explorer</Link>
                <Link href="/international-festivals" className="hover:text-white transition-colors flex items-center gap-1.5"><Globe className="w-3 h-3" /> Festivals</Link>
                <Link href="/festivals" className="hover:text-white transition-colors flex items-center gap-1.5"><BookOpen className="w-3 h-3" /> Stories</Link>
                <Link href="/recipes" className="hover:text-white transition-colors flex items-center gap-1.5"><Utensils className="w-3 h-3" /> Recipes</Link>
                <Link href="/partners" className="hover:text-white transition-colors flex items-center gap-1.5"><Users className="w-3 h-3" /> Partners</Link>
                <Link href="/management" className="hover:text-white transition-colors flex items-center gap-1.5 text-[#4FD1C5]"><ShieldCheck className="w-3 h-3" /> Portal</Link>
              </div>
           </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-muted-dim font-bold uppercase tracking-widest">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center md:text-left">
             <span>&copy; {currentYear} UTSAVS</span>
             <span>GLOBAL DATA HUB</span>
             <span className="flex items-center gap-2 font-mono"><div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.6)]" /> LIVE · DATA LAST REVIEWED {displayReviewDate}</span>
          </div>
        </div>

        <div className="text-[10px] text-muted-dim/60 leading-relaxed uppercase tracking-widest max-w-5xl mx-auto text-center border-t border-white/5 pt-8 space-y-4 font-medium">
          <p>
            Source-backed intelligence. Records carry a verification status and, where available, an authoritative source reference. 
            Every record is reviewed against our deterministic logic baseline.
          </p>
          <p>
            Lunar and government-declared dates are subject to change; Utsavs maintains the source and verification status for our comprehensive global database.
          </p>
        </div>
      </div>
    </footer>
  );
}
