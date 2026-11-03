'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DateIntelligenceRecord } from '@/lib/operational/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Zap, Info, BookOpen } from 'lucide-react';

interface OperationalResultCardProps {
  record: DateIntelligenceRecord;
}

export function OperationalResultCard({ record }: OperationalResultCardProps) {
  const metaParts = [];
  if (record.jurisdiction?.scope) metaParts.push(record.jurisdiction.scope.toUpperCase());
  if (record.temporal_kind === 'standing') metaParts.push("STANDING");
  if (record.evidence?.source_name) metaParts.push("SOURCED");

  const hasClickableUrl = record.evidence?.source_url && record.evidence.source_url.trim().length > 0;
  
  const isBlog = record.category === 'global_expansion' || record.id.startsWith('BLOG_');
  const linkLabel = isBlog ? "Read the Story →" : "Explore Guide →";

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
            {record.institution && (
              <span className="text-[#4FD1C5]">
                {record.institution.name}
              </span>
            )}
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-green-500/20 bg-green-500/5 text-[8px] font-bold uppercase tracking-wider text-green-400">
            Source Verified
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2 space-y-6">
        {/* Layer A: Cultural Story */}
        {record.description && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#4FD1C5]">
              <BookOpen className="w-3 h-3" /> Cultural Narrative
            </div>
            <p className="text-[13.5px] text-[#F4F1E8]/90 font-medium leading-relaxed">
                {record.description}
            </p>
          </div>
        )}

        {/* Layer B: Practical Tip */}
        {record.consequences.advice?.traveler && (
          <div className="p-4 bg-[#E8A33D]/5 border-l-2 border-[#E8A33D] rounded-r-lg space-y-1.5">
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8A33D]">
              <Zap className="w-3 h-3" /> Pro Tip
            </div>
            <p className="text-[13px] font-medium leading-relaxed italic text-[#F4F1E8]/90">
              "{record.consequences.advice.traveler}"
            </p>
          </div>
        )}

        {/* Layer C: Operational Fact */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#6E7495]">
            <Info className="w-3 h-3" /> Operational Fact
          </div>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
             <p className="text-[13px] font-medium leading-relaxed text-[#9AA1C0]">
               {record.consequences.implication}
             </p>
             {record.link && (
               <Link href={record.link} className="shrink-0">
                  <button className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white/5 text-white border border-white/10 font-bold text-[9px] uppercase tracking-widest h-9 px-4 rounded-xl hover:bg-white hover:text-black transition-all">
                    {linkLabel}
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
          <div className="md:text-right">
             <p className="font-bold uppercase tracking-widest text-[#6E7495]/60">Verified Date</p>
             <p className="font-mono text-[#9AA1C0]">{record.provenance?.verified_at || '—'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
