"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Info, BookOpen, ExternalLink, Zap } from "lucide-react";
import { getOperationalImpact } from "@/lib/operational/adapter";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isSameDay, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

interface DateIntelWidgetProps {
  countryCode?: string;
  agencyId?: string;
  theme?: "light" | "dark";
  className?: string;
}

/**
 * @fileOverview Embeddable Date Intelligence Widget
 * Enriched with full cultural narratives, journey advice, and verification status.
 * Now implements an "Upcoming Fallback" to ensure the demo is never empty.
 */
export function DateIntelWidget({ 
  countryCode = "IN", 
  agencyId, 
  theme = "dark",
  className 
}: DateIntelWidgetProps) {
  const [impact, setImpact] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const today = startOfToday();
    const startDate = format(today, "yyyy-MM-dd");
    const endDate = format(addDays(today, 60), "yyyy-MM-dd"); // Expanded range for intelligence demo

    getOperationalImpact({
      destination: countryCode,
      startDate,
      endDate,
      purpose: "travel"
    }).then(res => {
      setImpact(res);
      setLoading(false);
    }).catch(err => {
      console.error('WIDGET_DATA_FAILURE:', err);
      setLoading(false);
    });
  }, [countryCode]);

  const bgColor = theme === "dark" ? "bg-[#171D3A]" : "bg-white";
  const textColor = theme === "dark" ? "text-white" : "text-[#17151A]";
  const mutedColor = theme === "dark" ? "text-[#9AA1C0]" : "text-[#6E7495]";
  const borderColor = theme === "dark" ? "border-white/10" : "border-[#DED9D0]";

  const firstRecord = impact?.records?.[0];
  const isToday = firstRecord && isSameDay(parseISO(firstRecord.date), startOfToday());

  return (
    <Card className={cn("overflow-hidden rounded-2xl shadow-xl transition-all hover:scale-[1.01]", bgColor, borderColor, className)}>
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
        <div className="flex flex-col items-start leading-none">
          <span className="text-[18px] font-serif font-bold text-white">Utsavs</span>
          <span className="text-[7px] font-mono font-bold text-[#E8A33D] uppercase tracking-[0.2em]">Intelligence</span>
        </div>
        <div className="flex items-center gap-1.5 text-green-500/80">
          <ShieldCheck className="w-2.5 h-2.5" />
          <span className="text-[8px] font-bold uppercase tracking-widest">Live Engine</span>
        </div>
      </div>
      
      <CardContent className="p-5 space-y-6 text-left">
        <div className="space-y-1">
          <p className="text-[9px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest">
            {isToday ? "Global Pulse" : "Upcoming Signal"}
          </p>
          <h3 className={cn("text-lg font-bold leading-tight", textColor)}>
            {COUNTRY_LABELS[countryCode]} {isToday ? "Today" : "Radar"}
          </h3>
          <p className={cn("text-[10px] font-medium", mutedColor)}>
            {isMounted ? (firstRecord ? format(parseISO(firstRecord.date), "EEEE, d MMMM") : format(startOfToday(), "EEEE, d MMMM")) : "..."}
          </p>
        </div>

        {loading ? (
          <div className="h-20 flex items-center justify-center opacity-20">
             <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </div>
        ) : firstRecord ? (
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-700">
             <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                   <span className={cn("block text-[14px] font-bold", textColor)}>{firstRecord.name}</span>
                   <div className={cn(
                     "px-1.5 py-0.5 rounded border text-[7px] font-bold uppercase tracking-widest",
                     (firstRecord.date.startsWith('2027') || firstRecord.confidence === 'unverified')
                       ? "text-blue-400 border-blue-500/20 bg-blue-500/5"
                       : "text-green-400 border-green-500/20 bg-green-500/5"
                   )}>
                     {(firstRecord.date.startsWith('2027') || firstRecord.confidence === 'unverified') ? "AWAITING GAZETTE" : "VERIFIED"}
                   </div>
                </div>
                <div className="flex flex-wrap gap-2">
                   <span className={cn(
                     "text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-widest border",
                     firstRecord.holiday_status === 'compulsory' ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-white/5 text-[#6E7495] border-white/10"
                   )}>
                     {firstRecord.holiday_status === 'compulsory' ? 'Public Holiday' : 'Regional Observance'}
                   </span>
                </div>
             </div>
             
             {firstRecord.description && (
                <div className="space-y-1.5">
                   <div className="flex items-center gap-1.5 text-[8px] font-bold uppercase text-[#4FD1C5]">
                      <BookOpen className="w-2.5 h-2.5" /> Cultural Narrative
                   </div>
                   <p className={cn("text-[11px] leading-relaxed font-medium line-clamp-3", mutedColor)}>
                      {firstRecord.description}
                   </p>
                </div>
             )}

             <div className="p-3 bg-[#E8A33D]/5 border-l-2 border-[#E8A33D] rounded-r-lg space-y-1">
                <div className="flex items-center gap-1.5 text-[8px] font-bold uppercase text-[#E8A33D]">
                   <Zap className="w-2.5 h-2.5" /> Journey Advice
                </div>
                <p className={cn("text-[11px] leading-relaxed font-medium italic", textColor)}>
                   "{firstRecord.consequences.advice?.traveler || firstRecord.consequences.implication}"
                </p>
             </div>

             {firstRecord.evidence?.source_name && (
                <div className="pt-3 border-t border-white/5 space-y-1">
                   <p className="text-[7px] font-bold uppercase tracking-widest text-[#6E7495]">Authoritative Source</p>
                   <div className="flex items-center justify-between gap-4">
                      <span className="text-[8px] font-medium text-[#9AA1C0] truncate">{firstRecord.evidence.source_name}</span>
                      {firstRecord.evidence.source_url && (
                         <a href={firstRecord.evidence.source_url} target="_blank" rel="noopener noreferrer" className="text-[#4FD1C5] shrink-0 hover:underline">
                            <ExternalLink className="w-2.5 h-2.5" />
                         </a>
                      )}
                   </div>
                </div>
             )}
          </div>
        ) : (
          <div className="py-8 text-center space-y-2 border border-dashed border-white/5 rounded-xl bg-white/[0.02]">
            <Info className="w-4 h-4 mx-auto opacity-20" />
            <p className={cn("text-[10px] italic font-medium", mutedColor)}>Standard operational status. <br/> No public closures recorded.</p>
          </div>
        )}

        <div className="pt-2 border-t border-white/5 flex items-center justify-between opacity-60">
           <span className="text-[7px] font-bold text-[#6E7495] uppercase tracking-widest">Global Holiday Intelligence v4.2</span>
           {agencyId && <span className="text-[7px] font-mono text-[#6E7495]">REF: {agencyId}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
