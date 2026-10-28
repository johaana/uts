
'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DateIntelligenceRecord } from '@/lib/operational/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';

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
              Observed in: {record.jurisdiction.region || record.jurisdiction.country_name}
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
          <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-[#E8A33D]/20 bg-[#E8A33D]/5 text-[8px] font-bold uppercase tracking-wider text-[#E8A33D]">
            PLANNING INSIGHT
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2 space-y-4">
        <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
             <div className="flex-1 space-y-4">
                <div className="space-y-2">
                   <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#4FD1C5] mb-2">
                     Cultural Narrative
                   </h4>
                   <p className="text-[13.5px] text-[#F4F1E8]/90 font-medium leading-relaxed">
                      {record.description || "The underlying historical or religious significance for this date is being verified."}
                   </p>
                </div>

                <div className="space-y-2 pt-2">
                   <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D] mb-2">
                     {record.temporal_kind === 'standing' ? 'Policy Context' : 'Practical Impact'}
                   </h4>
                   <p className="text-[13.5px] font-medium leading-relaxed text-[#9AA1C0] italic">
                     "{record.consequences.implication}"
                   </p>
                </div>
             </div>
             {record.link && (
               <Link href={record.link} className="shrink-0 pt-2">
                  <button className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#E8A33D] text-[#0F1428] font-bold text-[9px] uppercase tracking-widest h-9 px-4 rounded-xl shadow-lg hover:bg-white">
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
             <p className="font-bold uppercase tracking-widest text-[#6E7495]/60">Last Verified</p>
             <p className="font-mono text-[#9AA1C0]">{record.provenance?.verified_at || '—'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
