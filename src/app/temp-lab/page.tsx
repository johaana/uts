'use client';

import React from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Zap, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview Design Strategy Lab v2.0
 * Focused exclusively on Option B (Editorial Guide - Serif Italic) 
 * across the Utsavs color palette.
 */
export default function DesignLabPage() {
  const sampleText = "Found 7 opportunities to maximize your vacation time. Scroll below to see specific leave-bridge recommendations for each.";

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-12 md:py-24">
        <div className="container mx-auto px-6 space-y-20">
          
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 text-center">
             <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                  <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">Typography Lab</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-white">The Editorial Guide</h1>
                <p className="text-lg text-[#9AA1C0] max-w-2xl mx-auto font-medium">Evaluating Option B (Serif + Italic) across the Utsavs color spectrum.</p>
             </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-16 animate-in fade-in duration-500">
             <div className="grid gap-12">
                
                {/* VARIATION 1: CLASSIC */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em] text-center">01. Classic (Paper White)</p>
                  <div className="p-10 bg-[#171D3A] rounded-[40px] border border-white/5 text-center">
                     <p className="text-2xl font-serif italic text-[#F4F1E8]/90 leading-relaxed">
                       "{sampleText}"
                     </p>
                  </div>
                </div>

                {/* VARIATION 2: SIGNATURE GOLD */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em] text-center">02. Signature (Utsavs Gold)</p>
                  <div className="p-10 bg-[#171D3A] rounded-[40px] border border-white/5 text-center">
                     <p className="text-2xl font-serif italic text-[#E8A33D] leading-relaxed">
                       "{sampleText}"
                     </p>
                  </div>
                </div>

                {/* VARIATION 3: SUCCESS TEAL */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em] text-center">03. Success (Teal Accent)</p>
                  <div className="p-10 bg-[#171D3A] rounded-[40px] border border-white/5 text-center">
                     <p className="text-2xl font-serif italic text-[#4FD1C5] leading-relaxed">
                       "{sampleText}"
                     </p>
                  </div>
                </div>

                {/* VARIATION 4: GHOST */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.3em] text-center">04. Ghost (Muted Dim)</p>
                  <div className="p-10 bg-[#171D3A] rounded-[40px] border border-white/5 text-center">
                     <p className="text-2xl font-serif italic text-[#6E7495] leading-relaxed">
                       "{sampleText}"
                     </p>
                  </div>
                </div>

             </div>

             <div className="pt-12 text-center">
                <p className="text-sm text-[#6E7495] font-medium max-w-lg mx-auto">
                  The serif italic style provides a "Human Expert" break between the technical summary boxes and the raw data list.
                </p>
             </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
