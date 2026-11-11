'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Loader2, 
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Info
} from "lucide-react";
import { getOperationalImpact } from '@/lib/operational/adapter';
import { OperationalQuery, OperationalResult, CanonicalRule, UserPurpose } from '@/lib/operational/types';
import { cn } from '@/lib/utils';
import { OperationalResultCard } from '@/components/operational/OperationalResultCard';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import { format, startOfToday, addDays } from 'date-fns';
import { evaluateQuery, resolveNow } from '@/lib/operational/engine';
import { dedupeByEvent } from '@/lib/operational/visibility';

const LENS_LABELS = {
  all: "All intelligence",
  government: "Offices",
  banking: "Banking",
  markets: "Markets",
  travel: "Movement"
};

const DOMAIN_GUIDANCE: Record<string, string> = {
  government: "No specific government or public sector advisories recorded for this date.",
  banking: "Standard banking operations expected unless a specific closure is listed.",
  markets: "Market sessions follow regular hours unless a specific session change is flagged.",
  travel: "Standard travel conditions apply. Check local transport for holiday schedules."
};

const PURPOSE_ADVICE = {
  travel: "Identify high-value travel windows where mid-week holidays create 4-day 'bridges'.",
  study: "Identify 'Admin Windows' — the best dates to visit universities or banks while avoiding institutional pauses.",
  business: "Assess 'Settlement Latency' — identify when holidays in two different countries will delay cross-border payments."
};

const SUMMARY_LABELS = {
  travel: "Long Weekend / Holiday Opportunities",
  study: "School / Admin Access Gaps",
  business: "Bank / Office Execution Risks"
};

export default function DateIntelligencePage() {
  const [canonicalRules, setCanonicalRules] = useState<CanonicalRule[]>([]);
  const [query, setQuery] = useState<OperationalQuery>({
    destination: 'US', 
    startDate: '', 
    endDate: '',   
    purpose: 'travel'
  });
  const [origin, setOrigin] = useState('IN'); 
  const [result, setResult] = useState<OperationalResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [activeLens, setActiveLens] = useState('all');

  useEffect(() => {
    const today = format(startOfToday(), 'yyyy-MM-dd');
    setQuery(prev => ({ ...prev, startDate: today, endDate: today }));
    
    // Fetch canonical rules through the secure public data provider
    fetch('/api/v1/intelligence/public')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setCanonicalRules(data.rules);
        }
      })
      .catch(console.error);
  }, []);

  const allAvailableCountries = useMemo(() => {
    const codes = canonicalRules.map(r => r.jurisdiction?.country_code).filter(Boolean);
    return Array.from(new Set(codes as string[])).sort();
  }, [canonicalRules]);

  const checkerData = useMemo(() => {
    if (!result?.records) return { national: 0, regional: 0, uniqueRegions: [] };
    
    const dateMap = new Map<string, 'national' | 'regional'>();
    const regions = new Set<string>();
    result.records.forEach(r => {
       const existing = dateMap.get(r.date);
       if (!existing || (existing === 'regional' && r.jurisdiction.scope === 'national')) {
          dateMap.set(r.date, r.jurisdiction.scope === 'national' ? 'national' : 'regional');
       }
       if (r.jurisdiction.region) regions.add(r.jurisdiction.region);
    });

    const values = Array.from(dateMap.values());
    return {
      national: values.filter(v => v === 'national').length,
      regional: values.filter(v => v === 'regional').length,
      uniqueRegions: Array.from(regions).sort()
    };
  }, [result]);

  const handleSearch = async (overrideQuery?: any) => {
    const q = overrideQuery || query;
    if (!q.startDate || canonicalRules.length === 0) return; 
    
    setIsSearching(true);
    setTimeout(() => {
      try {
        const now = resolveNow();
        const matches = evaluateQuery(canonicalRules, q, now);
        const originMatches = evaluateQuery(canonicalRules, { ...q, destination: origin }, now);

        const combinedRecords = [
            ...dedupeByEvent(originMatches).map(r => ({ ...r, originContext: true })),
            ...dedupeByEvent(matches)
        ];

        setResult({
            status: 'results_found',
            records: combinedRecords,
            query_context: q,
            metadata: { timestamp: new Date().toISOString(), source_connected: true, now_resolved: now.toISOString() }
        });
      } catch (e) {
        console.error(e);
      } finally {
        setIsSearching(false);
      }
    }, 400);
  };

  useEffect(() => {
    if (query.startDate && canonicalRules.length > 0) {
      handleSearch();
    }
  }, [query.startDate, origin, canonicalRules, query.purpose]);

  const changeDate = (days: number) => {
    if (!query.startDate) return;
    const current = new Date(query.startDate + 'T00:00:00');
    const target = addDays(current, days);
    const dateStr = format(target, 'yyyy-MM-dd');
    const newQuery = { ...query, startDate: dateStr, endDate: dateStr };
    setQuery(newQuery);
  };

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
      <Header />
      <main className="py-12 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4 text-left">
              <div className="text-[12.5px] font-mono text-[#F0C888] tracking-widest uppercase">★ Journey intelligence</div>
              <h1 className="text-3xl md:text-5xl font-headline font-medium leading-tight">From Origin to Destination.</h1>
              <p className="text-[#9AA1C0] leading-relaxed max-w-2xl font-medium">
                Identify the planning friction between two jurisdictions. Track holidays, travel signals and institutional evidence in a single view.
              </p>
            </div>

            <div className="bg-[#171D3A] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
              <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
                 <div className="p-8 space-y-4">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6E7495]">Departure (Origin)</label>
                    <Select value={origin} onValueChange={setOrigin}>
                       <SelectTrigger className="bg-[#0F1428] border-white/5 h-12 rounded-xl">
                          <SelectValue placeholder="Select Origin" />
                       </SelectTrigger>
                       <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                          {allAvailableCountries.map(code => (
                            <SelectItem key={code} value={code}>{COUNTRY_LABELS[code] || code}</SelectItem>
                          ))}
                       </SelectContent>
                    </Select>
                 </div>
                 <div className="p-8 space-y-4">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6E7495]">Arrival (Destination)</label>
                    <Select value={query.destination} onValueChange={d => setQuery({...query, destination: d})}>
                       <SelectTrigger className="bg-[#0F1428] border-white/5 h-12 rounded-xl">
                          <SelectValue placeholder="Select Destination" />
                       </SelectTrigger>
                       <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                          {allAvailableCountries.map(code => (
                            <SelectItem key={code} value={code}>{COUNTRY_LABELS[code] || code}</SelectItem>
                          ))}
                       </SelectContent>
                    </Select>
                 </div>
                 <div className="p-8 space-y-4">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6E7495]">Observation Date</label>
                    <div className="flex items-center gap-2">
                       <Button variant="ghost" size="icon" onClick={() => changeDate(-1)} className="text-[#6E7495] hover:text-white"><ChevronLeft /></Button>
                       <input 
                         type="date" 
                         value={query.startDate} 
                         onChange={e => setQuery({...query, startDate: e.target.value, endDate: e.target.value})}
                         className="flex-1 bg-[#0F1428] border-white/5 rounded-xl h-12 text-center text-sm font-bold uppercase tracking-widest"
                       />
                       <Button variant="ghost" size="icon" onClick={() => changeDate(1)} className="text-[#6E7495] hover:text-white"><ChevronRight /></Button>
                    </div>
                 </div>
              </div>
            </div>

            <div className="space-y-8">
               <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/5 pb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-green-500">Live Engine Analysis</span>
                  </div>
                  <div className="flex bg-white/5 p-1 rounded-full">
                     {Object.entries(LENS_LABELS).map(([k, v]) => (
                       <button 
                         key={k} 
                         onClick={() => setActiveLens(k)}
                         className={cn(
                           "px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                           activeLens === k ? "bg-[#E8A33D] text-[#0F1428]" : "text-[#6E7495] hover:text-white"
                         )}
                       >
                         {v}
                       </button>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  {isSearching ? (
                    <div className="py-24 text-center space-y-4">
                       <Loader2 className="w-10 h-10 animate-spin text-[#E8A33D] mx-auto" />
                       <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#6E7495]">Synchronising Authoritative Nodes...</p>
                    </div>
                  ) : result?.records.length ? (
                    <div className="grid gap-6">
                       {result.records.map((record) => (
                         <OperationalResultCard 
                           key={record.id} 
                           record={record} 
                           purpose={query.purpose}
                         />
                       ))}
                    </div>
                  ) : (
                    <div className="p-20 border-2 border-dashed border-white/10 rounded-[32px] text-center space-y-6 bg-white/[0.01]">
                       <Info className="w-12 h-12 text-[#6E7495] mx-auto opacity-40" />
                       <div className="space-y-2">
                          <h3 className="text-2xl font-headline font-bold text-white/90">Standard Operational Status</h3>
                          <p className="text-[#9AA1C0] max-sm mx-auto font-medium">
                            {DOMAIN_GUIDANCE[activeLens] || "No significant temporal friction points detected for this date and purpose."}
                          </p>
                       </div>
                    </div>
                  )}
               </div>
            </div>

            <div className="p-12 bg-white/5 rounded-[48px] border border-white/10 text-center space-y-8">
               <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">JOURNEY IMPACT SUMMARY</div>
               <div className="max-w-md mx-auto grid grid-cols-2 gap-6">
                   <div className="flex flex-col items-center p-6 bg-[#0F1428] rounded-2xl border border-white/5">
                      <b className="font-headline text-[32px] text-[#F0C888]">{result?.records.length || 0}</b>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] mt-1">
                        {SUMMARY_LABELS[query.purpose]}
                      </span>
                   </div>
                   <div className="flex flex-col items-center p-6 bg-[#0F1428] rounded-2xl border border-white/5">
                      <b className="font-headline text-[32px] text-[#4FD1C5]">{checkerData.national + checkerData.regional}</b>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] mt-1">
                        Days Affected
                      </span>
                      <div className="mt-2 flex gap-3 text-[9px] font-bold uppercase text-[#6E7495]">
                         <span>{checkerData.national} Nat.</span>
                         <span>{checkerData.regional} Reg.</span>
                      </div>
                   </div>
               </div>
               <div className="space-y-3">
                  <p className="text-lg text-[#9AA1C0] font-medium max-w-2xl mx-auto italic">
                    "{PURPOSE_ADVICE[query.purpose] || PURPOSE_ADVICE.travel}"
                  </p>
                  {checkerData.uniqueRegions.length > 0 && (
                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6E7495]">States Impacted: {checkerData.uniqueRegions.join(', ')}</p>
                  )}
               </div>
               <Button className="bg-[#4FD1C5] text-[#0F1428] font-bold px-10 h-14 rounded-2xl shadow-xl uppercase tracking-widest text-xs">
                  Download Full 2027 Forecast
               </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
