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
import { OperationalQuery, OperationalResult, CanonicalRule } from '@/lib/operational/types';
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

export default function DateIntelligencePage() {
  const [canonicalRules, setCanonicalRules] = useState<CanonicalRule[]>([]);
  const [query, setQuery] = useState<OperationalQuery>({
    destination: 'US', // Default Destination
    startDate: '', 
    endDate: '',   
    purpose: 'travel'
  });
  const [origin, setOrigin] = useState('IN'); // Default Origin
  const [result, setResult] = useState<OperationalResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [activeLens, setActiveLens] = useState('all');

  useEffect(() => {
    // Hydration safety: initialize dates on the client only
    const today = format(startOfToday(), 'yyyy-MM-dd');
    setQuery(prev => ({ ...prev, startDate: today, endDate: today }));
    
    // Fetch canonical rules through the secure internal API boundary
    fetch('/api/v1/intelligence/all')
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

  const handleSearch = async (overrideQuery?: any) => {
    const q = overrideQuery || query;
    if (!q.startDate || canonicalRules.length === 0) return; // Wait for hydration
    
    setIsSearching(true);
    // Use a small delay for visual feedback on query resolution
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

  // Run initial search once rules are loaded and query is hydrated
  useEffect(() => {
    if (query.startDate && canonicalRules.length > 0) {
      handleSearch();
    }
  }, [query.startDate, origin, canonicalRules]);

  const changeDate = (days: number) => {
    if (!query.startDate) return;
    const current = new Date(query.startDate + 'T00:00:00');
    const target = addDays(current, days);
    const dateStr = format(target, 'yyyy-MM-dd');
    const newQuery = { ...query, startDate: dateStr, endDate: dateStr };
    setQuery(newQuery);
  };

  const setToday = () => {
    const dateStr = format(startOfToday(), 'yyyy-MM-dd');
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

            <div className="border border-white/18 rounded-2xl bg-[#171D3A] overflow-hidden shadow-2xl">
              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-4 p-6 bg-[#1E2650] border-b border-white/10 items-end">
                <div className="space-y-2 text-left">
                  <label className="block text-[10.5px] font-mono text-[#6E7495] uppercase tracking-wider">Date</label>
                  <Input 
                    type="date" 
                    value={query.startDate} 
                    onChange={(e) => {
                      const d = e.target.value;
                      setQuery({...query, startDate: d, endDate: d});
                    }}
                    className="bg-[#0F1428] border-white/10 h-11"
                  />
                </div>
                <div className="space-y-2 text-left">
                  <label className="block text-[10.5px] font-mono text-[#6E7495] uppercase tracking-wider">Origin</label>
                  <Select value={origin} onValueChange={(v) => setOrigin(v)}>
                    <SelectTrigger className="bg-[#0F1428] border-white/10 h-11"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {allAvailableCountries.map(code => (
                        <SelectItem key={code} value={code}>{COUNTRY_LABELS[code] || code}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 text-left">
                  <label className="block text-[10.5px] font-mono text-[#6E7495] uppercase tracking-wider">Destination</label>
                  <Select value={query.destination} onValueChange={(v) => setQuery({...query, destination: v})}>
                    <SelectTrigger className="bg-[#0F1428] border-white/10 h-11"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {allAvailableCountries.map(code => (
                        <SelectItem key={code} value={code}>{COUNTRY_LABELS[code] || code}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 h-11">
                  <Button variant="ghost" onClick={setToday} className="h-full border border-white/10 hover:bg-white/5 px-4 font-bold text-xs uppercase tracking-widest">Today</Button>
                  <Button variant="ghost" size="icon" onClick={() => changeDate(-1)} className="h-full border border-white/10 hover:bg-white/5"><ChevronLeft className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => changeDate(1)} className="h-full border border-white/10 hover:bg-white/5"><ChevronRight className="w-4 h-4" /></Button>
                </div>
              </div>

              {/* Lenses */}
              <div className="flex flex-wrap gap-2 p-4 md:px-6 border-b border-white/10">
                {Object.entries(LENS_LABELS).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveLens(key)}
                    className={cn(
                      "px-3 md:px-4 py-2 text-[10px] md:text-[11.5px] font-bold uppercase tracking-wider rounded-full transition-all border",
                      activeLens === key 
                        ? "bg-[#E8A33D] text-[#0F1428] border-[#E8A33D]" 
                        : "bg-transparent text-[#9AA1C0] border-white/10"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Body */}
              <div className="grid grid-cols-1 md:grid-cols-2 text-left">
                {/* Left: Date context */}
                <div className="p-6 md:p-8 space-y-6 border-b md:border-b-0 md:border-r border-white/10">
                   <div className="space-y-1">
                      <p className="text-[10.5px] font-mono text-[#4FD1C5] uppercase tracking-widest">Journey Context</p>
                      <h2 className="text-2xl md:text-3xl font-headline font-medium text-[#F4F1E8] flex items-baseline gap-3">
                        {query.startDate ? new Date(query.startDate + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Loading...'}
                      </h2>
                      <div className="flex items-center gap-2 text-[13px] text-[#9AA1C0] font-medium">
                        <span>{COUNTRY_LABELS[origin]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>{COUNTRY_LABELS[query.destination]}</span>
                   </div>
                   </div>

                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
                      <div className="bg-[#1E2650] p-4 space-y-1">
                        <span className="text-[10px] font-mono text-[#6E7495] uppercase">Origin Pulse</span>
                        <p className="text-sm font-headline font-medium">
                          {result?.records.filter(r => (r as any).originContext).length || 0} alerts
                        </p>
                      </div>
                      <div className="bg-[#1E2650] p-4 space-y-1">
                        <span className="text-[10px] font-mono text-[#6E7495] uppercase">Destination Pulse</span>
                        <p className="text-sm font-headline font-medium">
                          {result?.records.filter(r => !(r as any).originContext).length || 0} alerts
                        </p>
                      </div>
                   </div>

                   <div className="pt-6 space-y-4">
                      {isSearching ? (
                        <div className="flex items-center gap-3 text-[#9AA1C0] py-4">
                           <Loader2 className="w-5 h-5 animate-spin" />
                           <span className="text-sm font-medium italic">Reconciling cross-border calendars...</span>
                        </div>
                      ) : result && result.records.length > 0 ? (
                        <div className="space-y-4">
                          <div className="p-5 border border-primary/20 bg-primary/5 rounded-xl text-left">
                            <div className="flex items-start gap-3">
                              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <p className="text-[12px] font-medium leading-relaxed">
                                Identified {result.records.length} significant temporal or operational signal(s) for this journey.
                              </p>
                            </div>
                          </div>
                          
                          {/* Corrected Metric Area */}
                          <div className="p-5 bg-white/5 border border-white/10 rounded-xl space-y-3">
                             <div className="flex justify-between items-baseline">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Verified Holiday & Closure Days</span>
                                <span className="text-2xl font-serif font-bold text-[#F0C888]">
                                  {Array.from(new Set(result.records.filter(r => r.holiday_status === 'compulsory').map(r => r.date))).length}
                                </span>
                             </div>
                             <p className="text-[10px] text-[#9AA1C0] leading-relaxed italic">
                                "Dates supported by evidence of a public holiday or applicable closure. Actual closures may vary by region, organisation and service."
                             </p>
                          </div>
                        </div>
                      ) : (
                        <div className="p-6 text-center border border-dashed border-white/10 rounded-xl">
                          <p className="text-sm text-[#9AA1C0] italic font-medium text-left">
                            No major mismatches or holidays are currently recorded for this pair of jurisdictions on this date.
                          </p>
                        </div>
                      )}
                   </div>
                </div>

                {/* Right: Operational signals */}
                <div className="p-6 md:p-8 space-y-6 bg-white/5 text-left">
                   <div className="space-y-1">
                      <p className="text-[10.5px] font-mono text-[#4FD1C5] uppercase tracking-widest">Operational Signals</p>
                   </div>
                   
                   <div className="space-y-4">
                      {isSearching ? (
                        <div className="space-y-4">
                          {[1,2,3].map(i => <div key={i} className="h-20 bg-white/5 animate-pulse rounded-lg"></div>)}
                        </div>
                      ) : result && result.records.length > 0 ? (
                        <div className="space-y-4">
                           {result.records
                             .filter(r => activeLens === 'all' || r.category === activeLens || (activeLens === 'government' && (r.category === 'holiday' || r.category === 'regional')))
                             .map(record => (
                               <div key={record.id} className="relative">
                                  {(record as any).originContext && (
                                     <span className="absolute -top-2 left-4 px-2 py-0.5 bg-[#E8A33D] text-[#0F1428] text-[8px] font-bold uppercase rounded-sm z-10">Origin Alert</span>
                                  )}
                                  <OperationalResultCard record={record} />
                               </div>
                             ))}
                        </div>
                      ) : (
                        <div className="space-y-8 pt-4">
                           {Object.entries(LENS_LABELS).filter(([k]) => k !== 'all').map(([key, label]) => (
                             <div key={key} className="flex justify-between items-start gap-4 group">
                                <div className="space-y-1 text-left">
                                   <p className="text-[11px] font-mono text-[#6E7495] uppercase tracking-wider">{label}</p>
                                   <p className="text-sm font-medium text-[#9AA1C0]">{DOMAIN_GUIDANCE[key] || "No specific operational impact recorded."}</p>
                                </div>
                                <span className="text-[10px] font-mono text-[#6E7495] px-2 py-0.5 border border-dashed border-white/10 rounded-full">REGULAR</span>
                             </div>
                           ))}
                        </div>
                      )}
                   </div>
                </div>
              </div>

              {/* Foot */}
              <div className="p-4 md:px-6 bg-[#1E2650] border-t border-white/10 text-[11.5px] text-[#6E7495] leading-relaxed text-left">
                <b>Utsavs Temporal Engine:</b> Reconciling deterministic jurisdictional rules against secondary institutional schedules. 
                All data is human-verified before being promoted to the authoritative index.
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
