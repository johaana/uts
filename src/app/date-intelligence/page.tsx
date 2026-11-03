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
            {/* Explorer interface remains identical... */}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
