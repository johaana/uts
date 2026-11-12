"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, MessageSquare, Plane, ChevronRight, Loader2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface InsuranceExpressWidgetProps {
  agencyId?: string;
  className?: string;
}

/**
 * @fileOverview Insurance Express Widget - Cinematic Simulation
 * 
 * Shows a professional "Get Quote" flow that simulates lead capture 
 * for partners without requiring a real-time binding handshake.
 */
export function InsuranceExpressWidget({ agencyId = "PARTNER", className }: InsuranceExpressWidgetProps) {
  const [step, setStep] = useState<'start' | 'calculating' | 'result'>('start');
  
  const handleSimulate = () => {
    setStep('calculating');
    setTimeout(() => setStep('result'), 1500);
  };

  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).$crisp) {
      (window as any).$crisp.push(['do', 'chat:open']);
    }
  };

  return (
    <Card className={cn("overflow-hidden rounded-2xl shadow-xl bg-[#171D3A] border-white/10 text-left w-full max-w-sm", className)}>
      <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-lg font-serif font-bold text-white leading-tight">Travel Protection</span>
          <span className="text-[7px] font-mono font-bold text-[#4FD1C5] uppercase tracking-[0.2em]">Partner Hub</span>
        </div>
        <ShieldCheck className="w-5 h-5 text-[#E8A33D] opacity-60" />
      </div>

      <CardContent className="p-5 space-y-6">
        {step === 'start' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-white/90 uppercase tracking-widest">Global Group Coverage</p>
              <p className="text-[10px] text-[#9AA1C0] leading-relaxed">
                Institutional-grade protection for international cohorts and large group bookings.
              </p>
            </div>
            
            <div className="p-4 bg-white/5 rounded-xl space-y-3">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-bold uppercase text-[#6E7495]">Avg. Age</span>
                  <span className="text-[10px] font-bold text-white">25 Years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-bold uppercase text-[#6E7495]">Duration</span>
                  <span className="text-[10px] font-bold text-white">30 Days</span>
                </div>
              </div>
            </div>

            <Button onClick={handleSimulate} className="w-full h-12 bg-[#4FD1C5] text-[#0F1428] hover:bg-white font-bold uppercase text-[10px] tracking-widest rounded-xl shadow-lg">
               Get Quick Quote <ChevronRight className="ml-2 w-3 h-3" />
            </Button>
          </div>
        )}

        {step === 'calculating' && (
          <div className="py-12 text-center space-y-4 animate-in zoom-in-95">
             <Loader2 className="w-8 h-8 animate-spin text-[#E8A33D] mx-auto" />
             <p className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#6E7495]">Calculating Risk Matrix...</p>
          </div>
        )}

        {step === 'result' && (
          <div className="space-y-6 animate-in fade-in zoom-in-95">
             <div className="p-5 bg-green-500/5 border border-green-500/20 rounded-xl text-center space-y-2">
                <p className="text-[9px] font-bold text-green-400 uppercase tracking-[0.2em]">Estimated Premium</p>
                <p className="text-3xl font-serif font-bold text-white">₹1,450*</p>
                <p className="text-[8px] text-[#6E7495] uppercase">*Simulated result for demo</p>
             </div>

             <div className="space-y-3">
                <div className="flex items-start gap-3">
                   <div className="p-1.5 bg-[#4FD1C5]/10 rounded-full shrink-0">
                      <Plane className="w-3 h-3 text-[#4FD1C5]" />
                   </div>
                   <p className="text-[10px] text-[#9AA1C0] leading-relaxed">Covers medical emergencies, trip delays, and baggage loss for standard student/travel cohorts.</p>
                </div>
             </div>

             <Button onClick={openChat} className="w-full h-12 bg-[#E8A33D] text-[#0F1428] hover:bg-white font-bold uppercase text-[10px] tracking-widest rounded-xl shadow-lg">
                Enquire for Group <MessageSquare className="ml-2 w-3 h-3" />
             </Button>

             <button onClick={() => setStep('start')} className="w-full text-[9px] font-bold text-[#6E7495] uppercase tracking-widest hover:text-white transition-colors">
                Back to Calculator
             </button>
          </div>
        )}

        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
           <div className="flex items-center gap-1.5 opacity-40">
              <Plane className="w-3 h-3 text-white" />
              <span className="text-[8px] font-bold uppercase tracking-widest text-[#6E7495]">Utsavs Network</span>
           </div>
           <span className="text-[8px] font-bold text-[#6E7495] uppercase">Ref: {agencyId}</span>
        </div>
      </CardContent>
    </Card>
  );
}