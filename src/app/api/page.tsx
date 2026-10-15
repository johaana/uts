'use client';

import React from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  Globe, 
  Terminal,
  Code,
  Link as LinkIcon,
  Zap,
  Activity,
  Info,
  Key,
  CheckCircle,
  ArrowRight,
  Database,
  Lock,
  Layers,
  Palette
} from "lucide-react";
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function ApiPage() {
  const jsonCode = `{
  "status": "success",
  "query": {
    "jurisdiction": "IN",
    "date": "2026-11-08",
    "purpose": "travel"
  },
  "records": [
    {
      "id": "RULE_IN_Diwali_dated_2026__2026-11-08",
      "name": "Diwali",
      "category": "public",
      "jurisdiction": {
        "country_code": "IN",
        "country_name": "India",
        "scope": "national"
      },
      "temporal_kind": "recurring",
      "state": "confirmed",
      "confidence_score": "high",
      "guide_url": "https://www.utsavs.com/festivals/diwali",
      "evidence": {
        "source_name": "DoPT OM F.No.12/2/2023-JCA",
        "last_checked": "2026-09-05"
      },
      "consequences": {
        "implication": "National Holiday. Mandatory commercial shutdown in most states.",
        "severity": "high",
        "affected_operations": ["banking", "government"]
      }
    }
  ],
  "metadata": {
    "timestamp": "2026-10-01T00:00:00.000Z",
    "source_connected": true,
    "version": "4.2.2-stable-aggregator",
    "now_resolved": "2026-10-01"
  }
}`;

  const scrollToDocs = () => {
    document.getElementById('docs')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).$crisp) {
      (window as any).$crisp.push(['do', 'chat:open']);
    }
  };

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="relative">
        {/* HERO */}
        <section className="py-20 md:py-32 border-b border-white/5 relative overflow-hidden bg-[#0F1428]">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#F4F1E8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-6xl auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-24 items-center">
               <div className="space-y-8 text-left">
                  <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 rounded-full">
                     <Terminal className="w-3 h-3 text-[#4FD1C5]" />
                     <span className="text-[10px] font-bold uppercase tracking-widest text-[#4FD1C5]">Utsavs Core API v1.0</span>
                  </div>
                  <h1 className="text-5xl md:text-8xl font-headline font-medium leading-[0.95] tracking-tighter text-left text-white">
                    Temporal data <br/>with integrity.
                  </h1>
                  <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium text-left max-w-xl">
                    The Utsavs API provides high-precision, story-aware holiday intelligence. Build with a deterministic engine that connects dates to culture.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <Button 
                      onClick={openChat}
                      className="bg-[#E8A33D] text-[#0F1428] hover:bg-[#F0C888] font-bold px-12 h-16 rounded-full shadow-2xl uppercase tracking-widest text-xs transition-all active:scale-95"
                    >
                      Request API Access
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={scrollToDocs}
                      className="h-16 px-10 border border-white/10 rounded-full text-sm font-bold hover:bg-white/5 uppercase tracking-widest text-xs"
                    >
                      View API Reference
                    </Button>
                  </div>
               </div>

               <div className="relative group hidden lg:block">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#E8A33D] to-[#4FD1C5] rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <div className="relative bg-[#0B0F22] p-8 md:p-12 rounded-3xl border border-white/10 shadow-3xl font-mono text-[13px] text-zinc-300 overflow-hidden text-left">
                    <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#4FD1C5]/40 flex items-center gap-2">
                        <Terminal className="w-3 h-3" /> response_materialized.json
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-[#4FD1C5] font-bold">
                        <span className="bg-[#4FD1C5]/10 px-2 py-0.5 rounded text-[10px]">GET</span>
                        <span>/api/v1/intelligence?cc=IN&date=2026-11-08</span>
                      </div>
                      <pre className="whitespace-pre-wrap leading-relaxed overflow-x-auto text-left border-l border-white/5 pl-4 py-2">
                        <code className="text-[#F4F1E8]">{jsonCode}</code>
                      </pre>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* CORE CONCEPTS */}
        <section className="py-24 bg-[#0B0F22]" id="concepts">
           <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                 <div className="space-y-6 text-left">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#4FD1C5]">
                       <Database className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-headline text-white">Deterministic</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Unlike AI guesses, our engine uses codified jurisdictional rules verified against primary source gazettes.</p>
                 </div>
                 <div className="space-y-6 text-left">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#E8A33D]">
                       <Layers className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-headline text-white">Story-Aware</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Returns direct links to the Utsavs cultural library. Connect high-precision dates to their underlying human narratives.</p>
                 </div>
                 <div className="space-y-6 text-left">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-purple-400">
                       <Lock className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-headline text-white">Traceable</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Every record exposes its source evidence and confidence score, providing a professional audit trail for compliance.</p>
                 </div>
              </div>
           </div>
        </section>

        {/* DOCUMENTATION */}
        <section id="docs" className="py-24 bg-[#0F1428] border-t border-white/5">
           <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto space-y-16">
                 <div className="text-left space-y-4">
                    <span className="text-[11px] font-mono text-[#E8A33D] font-bold uppercase tracking-[0.4em]">Developer Guide</span>
                    <h2 className="text-3xl font-headline font-medium text-white">Core API Reference</h2>
                 </div>

                 <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-24">
                    <div className="space-y-12 text-left">
                       <div className="space-y-6">
                          <h3 className="text-2xl font-bold font-headline flex items-center gap-3 text-white">
                             <CheckCircle className="w-6 h-6 text-[#4FD1C5]" /> 01. Authentication
                          </h3>
                          <p className="text-[#9AA1C0] font-medium leading-relaxed">
                            Every request must include an <code className="text-[#F4F1E8] bg-white/10 px-1.5 rounded">X-API-KEY</code> header. Access is restricted to authorized partners and can be managed in the <Link href="/management" className="text-white underline">Command Center</Link>.
                          </p>
                       </div>

                       <div className="space-y-6">
                          <h3 className="text-2xl font-bold font-headline flex items-center gap-3 text-white">
                             <Globe className="w-6 h-6 text-[#4FD1C5]" /> 02. Parameters
                          </h3>
                          <div className="space-y-4">
                             {[
                               { p: "jurisdiction", d: "Required. ISO 3166-1 alpha-2 country code (e.g., IN, JP, US)." },
                               { p: "date", d: "Required. ISO-8601 date string (YYYY-MM-DD)." },
                               { p: "purpose", d: "Optional. Context filter: travel, business, study, workforce, or logistics. Default: travel." }
                             ].map(param => (
                               <div key={param.p} className="flex gap-4 items-start border-b border-white/5 pb-4">
                                  <code className="text-[#E8A33D] font-bold min-w-[100px]">{param.p}</code>
                                  <p className="text-sm text-[#9AA1C0] font-medium">{param.d}</p>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <Card className="bg-[#171D3A] border border-white/10 overflow-hidden shadow-2xl rounded-3xl">
                          <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                             <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                             </div>
                             <span className="text-[10px] font-mono font-bold text-[#6E7495] uppercase">cURL Example</span>
                          </div>
                          <div className="p-6 md:p-8 font-mono text-[13px] text-zinc-300 bg-[#0F1428]/50 text-left overflow-x-auto">
                             <code className="block leading-relaxed whitespace-pre-wrap break-all">
                                <span className="text-teal">curl</span> -X GET <span className="text-white">"https://utsavs.com/api/v1/intelligence"</span> \<br/>
                                &nbsp;&nbsp;-H <span className="text-white">"X-API-KEY: YOUR_KEY"</span> \<br/>
                                &nbsp;&nbsp;-G \<br/>
                                &nbsp;&nbsp;--data-urlencode <span className="text-white">"jurisdiction=IN"</span> \<br/>
                                &nbsp;&nbsp;--data-urlencode <span className="text-white">"date=2026-11-08"</span>
                             </code>
                          </div>
                       </Card>
                       
                       <div className="p-8 border border-white/10 rounded-3xl bg-white/[0.01] space-y-4 text-left">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-[#E8A33D]">Rate Limiting</h4>
                          <p className="text-sm text-[#9AA1C0] leading-relaxed">Standard Partner Tier: 5,000 requests per month. Enterprise tiers available for high-volume platforms.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* WIDGET DOCS */}
        <section id="widgets" className="py-24 bg-[#0B0F22] border-t border-white/5">
           <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                 <div className="space-y-8 text-left">
                    <span className="text-[11px] font-mono text-[#4FD1C5] font-bold uppercase tracking-[0.4em]">No-Code Integration</span>
                    <h2 className="text-3xl md:text-6xl font-headline font-medium tracking-tight text-white leading-tight">The Widget Loader</h2>
                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                       Deploy the Utsavs experience on your site with a single script tag. The loader handles secure authentication, cross-domain iframes, and responsive layouts automatically.
                    </p>
                    
                    <div className="space-y-6 pt-4">
                       <h4 className="text-xl font-bold font-headline flex items-center gap-3 text-white">
                          <Palette className="w-5 h-5 text-[#E8A33D]" /> Widget Customization
                       </h4>
                       <p className="text-sm text-[#9AA1C0] leading-relaxed">
                          The loader supports two optional attributes for seamless white-label integration:
                       </p>
                       <ul className="space-y-3">
                          <li className="flex gap-4 items-start">
                             <code className="text-[#4FD1C5] font-bold min-w-[120px]">data-theme</code>
                             <p className="text-xs text-[#9AA1C0] font-medium">Set to <code className="text-white">light</code> or <code className="text-white">dark</code>. Default is dark.</p>
                          </li>
                          <li className="flex gap-4 items-start">
                             <code className="text-[#4FD1C5] font-bold min-w-[120px]">data-color</code>
                             <p className="text-xs text-[#9AA1C0] font-medium">Any valid Hex color (e.g., <code className="text-white">#FF5733</code>) to brand the primary elements.</p>
                          </li>
                       </ul>
                    </div>

                    <div className="pt-4">
                       <Button asChild variant="outline" className="border-white/10 hover:bg-white/5 font-bold uppercase tracking-widest text-xs h-12 px-8 rounded-full text-white">
                          <Link href="/partners">See Widgets in Action</Link>
                       </Button>
                    </div>
                 </div>
                 
                 <Card className="bg-[#171D3A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="px-6 py-4 bg-white/5 border-b border-white/5 text-left">
                       <span className="text-[10px] font-mono font-bold text-[#6E7495] uppercase">Embed Snippet</span>
                    </div>
                    <div className="p-8 font-mono text-[12px] text-zinc-400 bg-black/40 text-left leading-relaxed">
{`<div id="utsavs-date-widget"></div>
<script 
  src="https://utsavs.com/api/v1/loader" 
  data-key="YOUR_WIDGET_KEY"
  data-country="IN"
  data-theme="dark"
  data-color="#E8A33D"
></script>`}
                    </div>
                 </Card>
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
