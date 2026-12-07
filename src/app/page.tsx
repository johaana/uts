
"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { 
  COUNTRY_LABELS, 
} from '@/lib/calendar-intelligence';
import { evaluateQuery } from '@/lib/operational/engine';
import { DateIntelligenceRecord, CanonicalRule } from '@/lib/operational/types';
import { verifiedCountryCount, dedupeByEvent } from '@/lib/operational/visibility';
import { format, addDays, differenceInDays, isAfter, isSameDay, parseISO, startOfToday, isWeekend } from 'date-fns';
import { 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Info, 
  BookOpen, 
  Zap, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Plane, 
  GraduationCap, 
  Building2,
  Terminal,
  Globe
} from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

const PURPOSE_ADVICE = {
  traveler: "Discover how to leverage festival-based long weekends to maximize your vacation time.",
  study: "Identify administrative windows to ensure access to university admissions and support services.",
  corporate: "Assess cross-border settlement risks and local office availability."
};

const SUMMARY_LABELS = {
  traveler: "Long Weekend / Holiday Opportunities",
  study: "School / Admin Access Gaps",
  corporate: "Bank / Office Execution Risks"
};

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);
  const [allRecords, setAllRecords] = useState<DateIntelligenceRecord[]>([]);
  const [canonicalRules, setCanonicalRules] = useState<CanonicalRule[]>([]);
  const [mode, setMode] = useState<'traveler' | 'study' | 'corporate'>('traveler');
  const [compA, setCompA] = useState('IN'); 
  const [compB, setCompB] = useState('US'); 
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [todayKey, setTodayKey] = useState('');
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);
  const [expandedGlobal, setExpandedGlobal] = useState<string | null>(null);
  const [showNextAdvice, setShowNextAdvice] = useState(false);
  
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const now = startOfToday();
    const tKey = format(now, 'yyyy-MM-dd');
    setTodayKey(tKey);
    setStartDate(tKey);
    const end = addDays(now, 60); 
    setEndDate(format(end, 'yyyy-MM-dd'));

    fetch('/api/v1/intelligence/public')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setAllRecords(data.records || []);
          setCanonicalRules(data.rules || []);
        }
      })
      .catch(console.error);
  }, []);

  const vCount = useMemo(() => verifiedCountryCount(canonicalRules), [canonicalRules]);

  const filteredCountries = useMemo(() => {
    if (canonicalRules.length === 0) return [];
    const countrySet = new Set<string>();
    canonicalRules.forEach(rule => {
      const cc = rule.jurisdiction?.country_code;
      if (cc) countrySet.add(cc);
    });
    return Array.from(countrySet).sort((a, b) => (COUNTRY_LABELS[a] || a).localeCompare(COUNTRY_LABELS[b] || b));
  }, [canonicalRules]);

  const forwardIndex = useMemo(() => {
    const idx = new Map();
    if (!isMounted || !todayKey || allRecords.length === 0) return idx;
    allRecords.forEach(r => {
      if (!idx.has(r.date)) idx.set(r.date, []);
      idx.get(r.date).push(r);
    });
    return new Map(Array.from(idx.entries()).sort((a, b) => a[0].localeCompare(b[0])));
  }, [isMounted, todayKey, allRecords]);

  const todayEvents = useMemo(() => {
    if (!isMounted || !todayKey) return [];
    const events = (forwardIndex.get(todayKey) || []) as DateIntelligenceRecord[];
    return events.filter(e => e.temporal_kind !== 'standing');
  }, [forwardIndex, todayKey, isMounted]);

  const nextEvent = useMemo(() => {
    if (!isMounted || !todayKey || allRecords.length === 0) return null;
    const anchorDate = new Date(todayKey + 'T00:00:00');
    return allRecords.find(r => {
      const d = new Date(r.date + 'T00:00:00');
      return isAfter(d, anchorDate) && !isSameDay(d, anchorDate) && r.temporal_kind !== 'standing';
    });
  }, [isMounted, todayKey, allRecords]);

  const localSignalsFeed = useMemo(() => {
    if (!isMounted || !todayKey || allRecords.length === 0) return [];
    const anchorDate = new Date(todayKey + 'T00:00:00');
    
    const activeItems = allRecords.filter(r => {
      const d = new Date(r.date + 'T00:00:00');
      return (isSameDay(d, anchorDate) || isAfter(d, anchorDate)) && 
             differenceInDays(d, anchorDate) <= 60 &&
             r.temporal_kind !== 'standing';
    }).sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 15);

    if (activeItems.length > 0) {
        return activeItems.map((e: DateIntelligenceRecord) => {
            const d = new Date(e.date + 'T00:00:00');
            const isToday = isSameDay(d, anchorDate);
            return {
                text: `${e.name} · ${e.jurisdiction.region || COUNTRY_LABELS[e.jurisdiction.country_code]} · ${format(d, 'd MMM')}`,
                isLive: isToday
            };
        });
    }

    return [{
      text: `Standard global working day · ${vCount} jurisdictions verified.`,
      isLive: true
    }];
  }, [isMounted, todayKey, allRecords, vCount]);

  const checkerData = useMemo(() => {
    if (!startDate || !endDate || canonicalRules.length === 0) return { records: [], count: 0, opportunityCount: 0, opportunityRanges: [], nationalCount: 0, regionalCount: 0, uniqueRegions: [], recommendation: '' };
    
    const targetCountries = [compA, compB];
    const purposeMap: Record<string, any> = { traveler: 'travel', study: 'study', corporate: 'business' };
    
    let matches: DateIntelligenceRecord[] = [];
    targetCountries.forEach(c => {
      const countryMatches = evaluateQuery(canonicalRules, { destination: c, startDate, endDate, purpose: purposeMap[mode] }, new Date(todayKey + 'T00:00:00'));
      matches = [...matches, ...countryMatches];
    });

    const dedupedMatches = dedupeByEvent(matches).sort((a, b) => a.date.localeCompare(b.date));
    const uniqueDates = Array.from(new Set(dedupedMatches.map(m => m.date)));
    
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    
    let oppCount = 0;
    const oppRanges: string[] = [];
    let currentSeq: string[] = [];

    const isHoliday = (dStr: string) => {
      const dayMatches = dedupedMatches.filter(m => m.date === dStr);
      if (mode === 'corporate') {
        return dayMatches.some(m => m.holiday_status === 'compulsory');
      }
      return dayMatches.length > 0;
    };

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dStr = format(d, 'yyyy-MM-dd');
      const isWknd = isWeekend(d);
      const isHol = isHoliday(dStr);
      const isNonWorking = isWknd || isHol;

      if (isNonWorking) {
        currentSeq.push(dStr);
      } else {
        const prevDay = format(addDays(d, -1), 'yyyy-MM-dd');
        const nextDay = format(addDays(d, 1), 'yyyy-MM-dd');
        const isBridge = (isWeekend(addDays(d, -1)) && isHoliday(nextDay)) || 
                         (isHoliday(prevDay) && isWeekend(addDays(d, 1)));

        if (isBridge) {
          currentSeq.push(dStr);
          continue; 
        }

        if (currentSeq.length >= 3) {
          oppCount++;
          oppRanges.push(currentSeq[0]);
        }
        currentSeq = [];
      }
    }
    if (currentSeq.length >= 3) {
      oppCount++;
      oppRanges.push(currentSeq[0]);
    }

    const dateMap = new Map<string, 'national' | 'regional'>();
    const regions = new Set<string>();
    dedupedMatches.forEach(r => {
       const existing = dateMap.get(r.date);
       if (!existing || (existing === 'regional' && r.jurisdiction.scope === 'national')) {
          dateMap.set(r.date, r.jurisdiction.scope === 'national' ? 'national' : 'regional');
       }
       if (r.jurisdiction.region) regions.add(r.jurisdiction.region);
    });

    const breakdown = Array.from(dateMap.values());
    const totalAffected = uniqueDates.length;

    let recommendation = '';
    if (mode === 'traveler') {
      recommendation = `Found ${oppCount} opportunities to maximize your vacation time. Scroll below to see specific leave-bridge recommendations for each.`;
    } else if (mode === 'study') {
      recommendation = `Identified ${totalAffected} periods of restricted access. Plan your admissions and banking visits around these institutional gaps.`;
    } else if (mode === 'corporate') {
      recommendation = `${totalAffected} dates flagged for settlement latency. Ensure cross-border approvals are scheduled with local working-day buffers.`;
    }

    return { 
      records: dedupedMatches, 
      count: totalAffected, 
      opportunityCount: oppCount,
      opportunityRanges: oppRanges,
      nationalCount: breakdown.filter(v => v === 'national').length,
      regionalCount: breakdown.filter(v => v === 'regional').length,
      uniqueRegions: Array.from(regions).sort(),
      recommendation
    };
  }, [compA, compB, startDate, endDate, canonicalRules, mode, todayKey]);

  const scrollToOpportunities = () => {
    if (listRef.current) {
      listRef.current.scrollIntoView({ behavior: 'smooth' });
      if (checkerData.opportunityRanges.length > 0) {
        setExpandedRecord(checkerData.records.find(r => r.date === checkerData.opportunityRanges[0])?.id || null);
      }
    }
  };

  const getStatutoryLabel = (record: DateIntelligenceRecord) => {
    const isObserved = record.is_observed;
    if (isObserved) {
      if (mode === 'study') return 'IN-LIEU CLOSURE';
      if (mode === 'corporate') return 'SUBSTITUTE CLOSURE';
      return 'SUBSTITUTE HOLIDAY';
    }
    if (mode === 'study') return 'SCHOOLS CLOSED';
    if (mode === 'corporate') return 'BANKS CLOSED';
    return 'PUBLIC HOLIDAY';
  };

  const jsonCode = `{
  "status": "success",
  "record": {
    "id": "RULE_IN_Diwali_2026",
    "name": "Diwali",
    "date": "2026-11-08",
    "holiday_status": "compulsory",
    "confidence": "high",
    "jurisdiction": {
      "country_code": "IN",
      "scope": "national"
    },
    "evidence": {
      "source": "DoPT OM F.No.12/2/2023-JCA"
    }
  }
}`;

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans text-left">
      <Header />
      <main>
        <section className="hero !py-4 md:!py-12 relative overflow-hidden" id="explore" style={{ background: 'radial-gradient(circle at 70% 30%, #1E2650 0%, #0F1428 70%)' }}>
          <div className="wrap hero-grid !gap-4 md:!gap-12 relative z-10">
            <div className="hero-copy text-left">
              <h1 className="headline md:max-w-none max-w-[320px] !mb-4">
                Know before you fly. <br /> Know before you schedule.
              </h1>
              <p className="sub !mb-4 text-[#9AA1C0]">A holiday for one traveler is a closed office for another. Know which one you are. Same date. Different plans. Different consequences.</p>

              <aside className="hero-tracker md:order-last !mt-4 md:!mt-8" id="world">
                <div className="hero-tracker-head py-3 md:py-2.5">
                  <div>
                    <span className="hero-tracker-kicker uppercase tracking-[0.25em] text-[#4FD1C5] font-mono text-[10px] font-bold">LIVE UPDATES</span>
                    <strong className="text-xl md:text-[15px] font-headline">
                      {isMounted && todayKey ? format(new Date(todayKey + 'T00:00:00'), 'EEEE, d MMMM yyyy') : 'Loading...'}
                    </strong>
                  </div>
                  <button className="ml-2 p-1 hover:bg-white/5 rounded-full transition-all">
                    <RefreshCw className={cn("w-3 h-3 text-[#6E7495]")} />
                  </button>
                </div>

                <div className="text-left bg-white/[0.01]">
                   <div className="px-5 py-4 md:py-3 space-y-6 text-left border-b border-white/5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#4FD1C5]">GLOBAL IMPACTS</span>
                   </div>
                   <div className="divide-y divide-white/5">
                      {todayEvents.length > 0 ? todayEvents.map((item: DateIntelligenceRecord) => (
                        <div key={item.id} className="relative">
                           <button 
                             onClick={() => setExpandedGlobal(expandedGlobal === item.id ? null : item.id)}
                             className="w-full flex items-center justify-between px-5 py-3 md:py-2.5 hover:bg-white/5 transition-all text-left group"
                           >
                              <div className="flex items-center gap-3 flex-1 min-w-0 pr-4">
                                 <div className="relative flex h-1.5 w-1.5 shrink-0">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.6)]"></span>
                                 </div>
                                 <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                       <span className="block text-[14px] font-bold group-hover:text-[#4FD1C5] transition-colors">{item.name}</span>
                                    </div>
                                    <span className="block text-[9px] font-bold text-[#6E7495] uppercase tracking-widest font-mono">
                                       {COUNTRY_LABELS[item.jurisdiction.country_code]} · {item.jurisdiction.scope.toUpperCase()}
                                    </span>
                                 </div>
                              </div>
                              {expandedGlobal === item.id ? <ChevronUp className="w-4 h-4 text-[#6E7495] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#6E7495] shrink-0" />}
                           </button>
                           {expandedGlobal === item.id && (
                             <div className="px-5 pb-5 space-y-4 animate-in slide-in-from-top-2 duration-300">
                                <p className="text-[12.5px] text-[#9AA1C0] leading-snug font-medium border-l border-[#4FD1C5]/30 pl-3 italic">
                                   "{item.consequences.implication}"
                                </p>
                                {item.link && (
                                  <div className="pl-3">
                                     <Link href={item.link}>
                                        <button className="flex items-center gap-2 text-[10px] font-bold text-[#E8A33D] uppercase tracking-widest hover:translate-x-1 transition-transform">
                                           Explore Guide <ArrowRight className="w-3 h-3" />
                                        </button>
                                     </Link>
                                  </div>
                                )}
                             </div>
                           )}
                        </div>
                      )) : nextEvent ? (
                        <div className="px-5 py-5 md:py-4 text-left">
                           <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-[#E8A33D]">NEXT UP</span>
                                <div className="h-px flex-1 bg-white/5"></div>
                              </div>
                              <div className="space-y-1">
                                 <button 
                                   onClick={() => setShowNextAdvice(!showNextAdvice)}
                                   className="w-full flex items-center justify-between text-left group"
                                 >
                                   <div className="space-y-0.5 flex-1 min-w-0 pr-4">
                                      <div className="flex items-center gap-2">
                                        <span className="block text-[17px] font-bold text-[#F4F1E8]/90 leading-tight group-hover:text-[#4FD1C5] transition-colors">{nextEvent.name}</span>
                                      </div>
                                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                         <span className="text-[10px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest whitespace-nowrap">
                                            {format(new Date(nextEvent.date + 'T00:00:00'), 'd MMMM yyyy')}
                                         </span>
                                         <span className={cn(
                                           "text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-widest border border-white/10 whitespace-nowrap",
                                           nextEvent.holiday_status === 'compulsory' ? "bg-red-500/10 text-red-400 border-red-500/20" : 
                                           "bg-white/5 text-[#6E7495]"
                                         )}>
                                            {COUNTRY_LABELS[nextEvent.jurisdiction.country_code]} · {nextEvent.holiday_status?.toUpperCase() || 'OBSERVANCE'}
                                         </span>
                                      </div>
                                   </div>
                                   {showNextAdvice ? <ChevronUp className="w-4 h-4 text-[#6E7495] shrink-0" /> : <ChevronDown className="h-4 w-4 text-[#6E7495] shrink-0" />}
                                 </button>
                                 
                                 {showNextAdvice && (
                                   <div className="pt-2.5 space-y-4 animate-in slide-in-from-top-2 duration-300">
                                      <p className="text-[12px] text-[#9AA1C0] leading-relaxed font-medium italic border-l border-[#E8A33D]/30 pl-3">
                                         "{nextEvent.consequences.implication}"
                                      </p>
                                      {nextEvent.link && (
                                        <div className="pl-3">
                                           <Link href={nextEvent.link}>
                                              <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:translate-x-1 transition-transform text-[#E8A33D]">
                                                 Explore Guide <ArrowRight className="w-3 h-3" />
                                              </button>
                                           </Link>
                                        </div>
                                      )}
                                   </div>
                                 )}
                              </div>
                           </div>
                        </div>
                      ) : (
                        <div className="px-5 py-6 text-left">
                           <p className="text-[13px] font-medium text-[#F4F1E8]/90 leading-relaxed max-w-lg italic font-display">
                              Standard Global business day. High-trust window for international meetings and cross-border office operations.
                           </p>
                        </div>
                      )}
                   </div>
                </div>

                <div className="hero-tracker-feed !py-4 bg-[#1E2650]/40">
                  <div className="marquee">
                    <div className="marquee-track">
                      {localSignalsFeed.concat(localSignalsFeed).map((item, i) => (
                        <span className="chip flex items-center gap-3 !border-white/5 bg-white/[0.02]" key={i}>
                          <span className="relative flex h-1.5 w-1.5 shrink-0">
                            {item.isLive && (
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            )}
                            <span className={cn(
                              "relative inline-flex rounded-full h-1.5 w-1.5",
                              item.isLive ? "bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.6)]" : "bg-[#6E7495]/40"
                            )}></span>
                          </span>
                          <b className={cn("text-[13px]", !item.isLive && "text-[#6E7495] font-normal")}>{item.text}</b>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            <div className="checker text-left order-1 !p-5 md:!p-7 shadow-2xl bg-[#171D3A]">
              <div className="checker-top">
                <h3 className="font-serif text-[#F4F1E8]">Journey Intelligence</h3>
              </div>

              <div className="mode-toggle !mb-3 bg-[#0F1428]">
                {(['traveler', 'study', 'corporate'] as const).map(m => (
                  <button 
                    key={m} 
                    type="button" 
                    className={cn(mode === m && "active")} 
                    onClick={() => setMode(m)}
                  >
                    {m === 'traveler' ? 'Travel' : m === 'study' ? 'Study abroad' : 'Business travel'}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="checker-field">
                    <label>Origin</label>
                    <select value={compA} onChange={e => setCompA(e.target.value)} className="bg-[#0F1428] border-white/10">
                      {filteredCountries.map(code => (
                        <option key={code} value={code}>{COUNTRY_LABELS[code] || code}</option>
                      ))}
                    </select>
                  </div>
                  <div className="checker-field">
                    <label>Destination</label>
                    <select value={compB} onChange={e => setCompB(e.target.value)} className="bg-[#0F1428] border-white/10">
                      {filteredCountries.map(code => (
                        <option key={code} value={code}>{COUNTRY_LABELS[code] || code}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 date-row">
                  <div className="checker-field">
                    <label>From</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="bg-[#0F1428] border-white/10" />
                  </div>
                  <div className="checker-field">
                    <label>To</label>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="bg-[#0F1428] border-white/10" />
                  </div>
                </div>

                <div className="pt-2 space-y-4 border-b border-white/10 pb-4 text-center">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">JOURNEY IMPACT SUMMARY</div>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={scrollToOpportunities}
                      className="flex flex-col items-center p-4 bg-white/5 rounded-2xl relative group hover:bg-[#E8A33D]/10 transition-colors cursor-pointer border border-transparent hover:border-[#E8A33D]/20"
                    >
                      <b className="font-serif text-[32px] text-[#F0C888]">{checkerData.opportunityCount}</b>
                      <span className="text-[10px] text-[#6E7495] block font-bold uppercase tracking-widest mt-1">
                        {SUMMARY_LABELS[mode]}
                      </span>
                    </button>
                    <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl">
                      <b className="font-serif text-[32px] text-[#4FD1C5]">{checkerData.count}</b>
                      <span className="text-[10px] text-[#6E7495] block font-bold uppercase tracking-widest mt-1">
                        Days Affected
                      </span>
                      <div className="mt-2 flex gap-3 text-[9px] font-bold uppercase text-[#6E7495]">
                         <span className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#E8A33D]" /> {checkerData.nationalCount} Nat.</span>
                         <span className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#4FD1C5]" /> {checkerData.regionalCount} Reg.</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="py-4 border-b border-white/10 space-y-3">
                    <p className="text-[16px] font-serif italic text-[#F4F1E8]/90 leading-relaxed text-center">
                      "{checkerData.recommendation}"
                    </p>
                </div>

                <div ref={listRef} className="checker-list max-h-[380px] overflow-y-auto custom-scrollbar pr-1 text-left">
                   {checkerData.records.length > 0 ? checkerData.records.map((r) => (
                     <div key={r.id} className="border-b border-white/5 last:border-0 group">
                        <button 
                          onClick={() => setExpandedRecord(expandedRecord === r.id ? null : r.id)}
                          className="w-full flex items-center justify-between py-6 md:py-4 hover:bg-white/[0.02] transition-all text-left"
                        >
                           <div className="flex items-center gap-4 md:gap-5 flex-1 min-w-0 pr-4">
                              <div className="impact-date w-16 md:w-20 shrink-0 font-mono text-[10px] text-[#6E7495] uppercase text-left leading-tight">
                                {format(new Date(r.date + 'T00:00:00'), 'EEE, dd MMM')}
                              </div>
                              <div className="space-y-0.5 flex-1 min-w-0 pr-4">
                                 <span className="block font-bold text-[14px] group-hover:text-[#F0C888] transition-colors leading-snug break-words">{r.name}</span>
                                 <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <span className="text-[9px] font-mono font-bold text-[#6E7495] uppercase tracking-widest">
                                       Observed in: {r.jurisdiction.region || r.jurisdiction.country_name}
                                    </span>
                                    <span className={cn(
                                      "text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-widest border",
                                      r.holiday_status === 'compulsory' ? "bg-red-500/10 text-red-400 border-red-500/20" : 
                                      r.holiday_status === 'restricted' ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                                      "bg-white/5 text-[#6E7495] border-white/10"
                                    )}>
                                       {r.holiday_status === 'compulsory' ? getStatutoryLabel(r) : 
                                        r.holiday_status === 'restricted' ? 'REGIONAL HOLIDAY' : 
                                        'CULTURAL OBSERVANCE'}
                                    </span>
                                 </div>
                              </div>
                           </div>
                           {expandedRecord === r.id ? <ChevronUp className="w-4 h-4 text-[#6E7495] shrink-0" /> : <ChevronDown className="h-4 w-4 text-[#6E7495] shrink-0" />}
                        </button>
                        {expandedRecord === r.id && (
                          <div className="pb-8 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300 px-5 md:px-20">
                             <div className="flex justify-start">
                                {r.date.startsWith('2027') || r.confidence === 'unverified' ? (
                                   <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-[8px] font-bold uppercase tracking-wider text-blue-400">
                                      Awaiting 2027 Gazette
                                   </div>
                                ) : (
                                   <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-green-500/20 bg-green-500/5 text-[8px] font-bold uppercase tracking-wider text-green-400">
                                      Verified
                                   </div>
                                )}
                             </div>

                             {r.description && (
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#4FD1C5]">
                                    <BookOpen className="w-3 h-3" /> Cultural Narrative
                                  </div>
                                  <p className="text-[13.5px] text-[#F4F1E8]/90 font-medium leading-relaxed">
                                      {r.description}
                                  </p>
                                </div>
                             )}

                             <div className="p-4 bg-white/5 border-l-2 border-[#F0C888] rounded-r-lg space-y-3">
                                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                  <Zap className="w-3 h-3" /> Journey Advice
                                </div>
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                   <div className="flex-1">
                                      <p className="text-[13px] font-medium leading-relaxed italic text-[#F4F1E8]/90">
                                        "{r.consequences.advice?.[mode === 'traveler' ? 'traveler' : mode === 'study' ? 'study' : 'corporate'] || r.consequences.implication}"
                                      </p>
                                   </div>
                                   {r.link && (
                                     <Link href={r.link} className="shrink-0 pt-1">
                                        <button className="flex items-center gap-2 text-[10px] font-bold text-[#E8A33D] uppercase tracking-widest hover:translate-x-1 transition-transform">
                                           Explore Guide <ArrowRight className="w-3 h-3" />
                                        </button>
                                     </Link>
                                   )}
                                </div>
                             </div>

                             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[9px] text-[#6E7495] border-t pt-4 border-white/5">
                                <div className="space-y-1">
                                    <p className="font-bold uppercase tracking-widest text-[#6E7495]/60">Source Evidence</p>
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-medium text-[#9AA1C0]">{r.evidence.source_name ?? 'No source recorded'}</span>
                                        {r.evidence.source_url && (
                                            <a href={r.evidence.source_url} target="_blank" rel="noopener noreferrer" className="text-[#4FD1C5] hover:underline">
                                                View Original
                                            </a>
                                        )}
                                    </div>
                                </div>
                             </div>
                          </div>
                        )}
                     </div>
                   )) : (
                     <div className="py-20 text-center space-y-4 opacity-40">
                        <p className="text-sm font-medium">Standard working calendar. <br/> No specific signals detected.</p>
                     </div>
                   )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SOLUTION SCOPES */}
        <section className="py-24 border-t border-white/5 bg-[#0F1428]">
           <div className="wrap space-y-16">
              <div className="max-w-3xl text-left space-y-4">
                 <div className="flex items-center gap-2 text-[#4FD1C5]">
                    <Zap className="w-4 h-4 fill-current" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.4em]">Solution Scopes</span>
                 </div>
                 <h2 className="text-3xl md:text-6xl font-headline font-bold text-white tracking-tighter leading-tight text-left">One date. <br/> Three consequences.</h2>
                 <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed text-left">Utsavs provides the multi-layered intelligence needed to navigate complex global calendars across different operational needs.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {[
                   { 
                     icon: Plane, 
                     t: "Leisure Travel", 
                     s: "When to go",
                     d: "Understand the cultural intensity of your destination. Flag festivals that drive high-density migration or unexpected closures." 
                   },
                   { 
                     icon: GraduationCap, 
                     t: "Education Partners", 
                     s: "When to arrive",
                     d: "Put institutional calendars and arrival timing around your dates. Align visa interviews and orientation with verified host-country intelligence." 
                   },
                   { 
                     icon: Building2, 
                     t: "Global HR & Fintech", 
                     s: "When to operate",
                     d: "Manage global workforce calendars with precision. Identify local regional holidays that affect payroll, meetings, and office availability." 
                   }
                 ].map((p) => (
                   <Card key={p.t} className="bg-[#171D3A] border-white/5 p-10 rounded-[32px] text-left space-y-6 hover:border-[#4FD1C5]/30 transition-colors group">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#4FD1C5] group-hover:scale-110 transition-transform">
                         <p.icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-[#E8A33D] uppercase tracking-widest">{p.s}</span>
                        <h3 className="text-2xl font-headline font-bold text-white">{p.t}</h3>
                        <p className="text-[#9AA1C0] leading-relaxed font-medium text-sm">{p.d}</p>
                      </div>
                   </Card>
                 ))}
              </div>
           </div>
        </section>

        {/* SECTION 3: WORLD PULSE TICKER */}
        <section className="py-12 bg-[#171D3A] border-y border-white/10 overflow-hidden">
          <div className="wrap flex items-center gap-12">
            <div className="flex gap-9 shrink-0 pr-9 border-r border-white/10">
              <div className="text-left"><b className="font-headline text-2xl text-white">12</b><span className="text-[10px] text-[#6E7495] uppercase tracking-wider block font-bold">Countries</span></div>
              <div className="text-left"><b className="font-headline text-2xl text-white">4</b><span className="text-[10px] text-[#6E7495] uppercase tracking-wider block font-bold">Holidays</span></div>
            </div>
            <div className="relative flex-1 overflow-hidden whitespace-nowrap">
              <div className="inline-flex gap-6 marquee-track">
                {[
                  { f: '🇮🇳', c: 'India', e: 'Janmashtami Signal' },
                  { f: '🇯🇵', c: 'Japan', e: '2027 confirmed' },
                  { f: '🇺🇸', c: 'USA', e: 'Labor Day Window' },
                  { f: '🇸🇬', c: 'SGP', e: 'MOM verified' },
                  { f: '🇬🇧', c: 'UK', e: 'Bank Holiday rule' },
                  { f: '🇦🇺', c: 'AUS', e: 'FWO verified' }
                ].concat([
                  { f: '🇮🇳', c: 'India', e: 'Janmashtami Signal' },
                  { f: '🇯🇵', c: 'Japan', e: '2027 confirmed' },
                  { f: '🇺🇸', c: 'USA', e: 'Labor Day Window' },
                  { f: '🇸🇬', c: 'SGP', e: 'MOM verified' },
                  { f: '🇬🇧', c: 'UK', e: 'Bank Holiday rule' },
                  { f: '🇦🇺', c: 'AUS', e: 'FWO verified' }
                ]).map((item, i) => (
                  <span key={i} className="text-[13px] text-[#9AA1C0] border border-white/5 bg-white/[0.02] px-4 py-2 rounded-full flex items-center gap-2 font-medium">
                    <span>{item.f}</span> <b className="text-[#F4F1E8] font-bold">{item.c}</b> — {item.e}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: TRUST PILLARS */}
        <section className="py-24 bg-[#171D3A]/40">
           <div className="wrap space-y-16">
              <div className="max-w-3xl text-left space-y-4">
                 <div className="flex items-center gap-2 text-[#E8A33D]">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.4em]">The Verification Guard</span>
                 </div>
                 <h2 className="text-3xl md:text-6xl font-headline font-bold text-white tracking-tighter leading-tight text-left">Trust is part of the data.</h2>
                 <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed text-left">Unlike generic AI predictions, Utsavs uses a deterministic engine cross-checked against primary sources.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {[
                   { icon: Database, t: "Deterministic", d: "Every date in our verified set is backed by official government gazettes or institutional calendars. We don't guess." },
                   { icon: BookOpen, t: "Story-Aware", d: "We connect high-precision dates to their underlying human narratives, providing the 'Why' behind every operational signal." },
                   { icon: ShieldCheck, t: "Traceable", d: "Every high-impact record exposes its source evidence, providing a professional audit trail for compliance and risk assessment." }
                 ].map((p) => (
                   <Card key={p.t} className="bg-[#171D3A] border-white/5 p-10 rounded-[32px] text-left space-y-6 hover:border-white/10 transition-colors">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#E8A33D]">
                         <p.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-headline font-bold text-white">{p.t}</h3>
                      <p className="text-[#9AA1C0] leading-relaxed font-medium">{p.d}</p>
                   </Card>
                 ))}
              </div>
           </div>
        </section>

        {/* SECTION 5: API EVIDENCE */}
        <section className="py-24 bg-[#0F1428] border-t border-white/5">
          <div className="wrap grid lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
            <div className="space-y-8 text-left">
               <div className="flex items-center gap-3 text-[#4FD1C5]">
                  <Terminal className="w-5 h-5" />
                  <span className="text-[12px] font-mono font-bold uppercase tracking-[0.4em]">The API Evidence</span>
               </div>
               <h2 className="text-3xl md:text-7xl font-headline font-bold text-white leading-[0.95] tracking-tighter text-left">
                  Temporal data <br/> with integrity.
               </h2>
               <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-xl text-left">
                  Our engine exposes the raw intelligence metadata—date models, confidence tiers, and primary source links—for technical consumption.
               </p>
               <Link href="/api">
                  <button className="h-14 px-10 border border-white/10 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white/5 transition-all text-white">
                    Explore API Reference
                  </button>
               </Link>
            </div>

            <div className="relative group w-full">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E8A33D] to-[#4FD1C5] rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative bg-[#0B0F22] p-8 md:p-10 rounded-3xl border border-white/10 shadow-3xl font-mono text-[13px] text-zinc-300 overflow-hidden text-left">
                <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/40"></div>
                  </div>
                  <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">response_materialized.json</div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-[#4FD1C5] font-bold">
                    <span className="bg-[#4FD1C5]/10 px-2 py-0.5 rounded text-[10px]">GET</span>
                    <span className="text-[11px]">/api/v1/intelligence?cc=IN&date=2026-11-08</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed overflow-x-auto text-left border-l border-white/5 pl-4 py-2 scrollbar-hide">
                    <code className="text-[#F4F1E8]/90">{jsonCode}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
