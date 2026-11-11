'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DateIntelligenceRecord, UserPurpose } from '@/lib/operational/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Zap, Info, BookOpen } from 'lucide-react';

interface OperationalResultCardProps {
  record: DateIntelligenceRecord;
  purpose?: UserPurpose;
}

export function OperationalResultCard({ record, purpose = "travel" }: OperationalResultCardProps) {
  const metaParts = [];
  if (record.jurisdiction?.scope) metaParts.push(record.jurisdiction.scope.toUpperCase());
  if (record.temporal_kind === 'standing') metaParts.push("STANDING");
  if (record.evidence?.source_name) metaParts.push("SOURCED");

  const hasClickableUrl = record.evidence?.source_url && record.evidence.source_url.trim().length > 0;
  
  // Purpose-aware advice extraction
  const proTip = record.consequences.advice?.[purpose === 'business' ? 'corporate' : purpose === 'study' ? 'study' : 'traveler'] || record.consequences.implication;

  // HONEST UNCERTAINTY: Differentiate between 2026 (Verified) and 2027 (Awaiting Gazette)
  const is2027 = record.date && record.date.startsWith('2027');
  const isUnverified = record.confidence === 'unverified';
  
  const verificationBadge = (is2027 || isUnverified)
    ? { label: "AWAITING 2027 GAZETTE", color: "text-blue-400 border-blue-500/20 bg-blue-500/5" }
    : { label: "VERIFIED", color: "text-green-400 border-green-500/20 bg-green-500/5" };

  // Approved Dynamic Red Badge Logic (Observed aware)
  const getStatutoryLabel = () => {
    const isObserved = record.is_observed;
    if (isObserved) {
      if (purpose === 'study') return 'IN-LIEU CLOSURE';
      if (purpose === 'business') return 'SUBSTITUTE CLOSURE';
      return 'SUBSTITUTE HOLIDAY';
    }
    if (purpose === 'study') return 'SCHOOLS CLOSED';
    if (purpose === 'business') return 'BANKS CLOSED';
    return 'PUBLIC HOLIDAY';
  };

  return (
    <Card className="mb-4 border-l-4 border-l-[#E8A33D] overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left bg-[#171D3A]">
      <CardHeader className="bg-white/[0.02] py-4 px-6 flex flex-col sm:flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-lg leading-tight text-white">{record.name}</h3>
            <div className="text-[9px] font-bold text-[#6E7495] uppercase tracking-widest font-mono">
              {metaParts.join(' / ')}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#9AA1C0] font-medium">
            <span>
              {record.temporal_kind === 'standing' ? 'Ongoing Policy' : record.date}
            </span>
            <span>
              {record.jurisdiction.region || record.jurisdiction.country_name}
            </span>
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2">
           <div className={cn("flex items-center gap-1 px-2 py-0.5 rounded border text-[8px] font-bold uppercase tracking-wider", verificationBadge.color)}>
             {verificationBadge.label}
           </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2 space-y-6">
        {/* Layer A: Cultural Narrative */}
        {record.description && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">
              <BookOpen className="w-3 h-3" /> Cultural Narrative
            </div>
            <p className="text-[13.5px] text-[#F4F1E8]/90 font-medium leading-relaxed">
                {record.description}
            </p>
          </div>
        )}

        {/* Layer B: Pro Tip (Practical Intelligence) */}
        {proTip && (
          <div className="p-4 bg-[#E8A33D]/5 border-l-2 border-[#E8A33D] rounded-r-lg space-y-1.5">
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
              <Zap className="w-3 h-3" /> Good to know
            </div>
            <p className="text-[13px] font-medium leading-relaxed italic text-[#F4F1E8]/90">
              "{proTip}"
            </p>
          </div>
        )}

        {/* Layer C: Operational Fact */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">
            <Info className="w-3 h-3" /> Operational Fact
          </div>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
             <div className="flex-1 space-y-3">
                <p className="text-[13px] font-medium leading-relaxed text-[#9AA1C0]">
                  {record.consequences.implication}
                </p>
                <div className="flex flex-wrap gap-2">
                   <span className={cn(
                      "text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-widest border",
                      record.holiday_status === 'compulsory' ? "bg-red-500/10 text-red-400 border-red-500/20" : 
                      record.holiday_status === 'restricted' ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                      "bg-white/5 text-[#6E7495] border-white/10"
                    )}>
                       {record.holiday_status === 'compulsory' ? getStatutoryLabel() : 
                        record.holiday_status === 'restricted' ? 'REGIONAL HOLIDAY' : 
                        'CULTURAL OBSERVANCE'}
                   </span>
                </div>
             </div>
             {record.link && (
               <Link href={record.link} className="shrink-0">
                  <button className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white/5 text-white border border-white/10 font-bold text-[9px] uppercase tracking-widest h-9 px-4 rounded-xl hover:bg-white hover:text-black transition-all">
                    Explore Guide →
                  </button>
               </Link>
             )}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[9px] text-[#6E7495] border-t pt-4 border-white/5">
          <div className="space-y-1">
            <p className="font-bold uppercase tracking-widest text-[#6E7495]/60">Source Evidence</p>
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-[#9AA1C0]">{record.evidence.source_name ?? 'No source recorded'}</span>
              {hasClickableUrl && (
                <a href={record.evidence.source_url} target="_blank" rel="noopener noreferrer" className="text-[#4FD1C5] hover:underline">
                  View Original
                </a>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
