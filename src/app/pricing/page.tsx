'use client';

import React from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, MessageSquare, Zap, Globe, ShieldCheck } from "lucide-react";
import Link from 'next/link';
import { VERIFIED_COUNTRY_COUNT } from '@/lib/coverage';
import { cn } from "@/lib/utils";

/**
 * @fileOverview Pricing Strategy - Tiered Model
 * 1. Standard: Discovery & Free Widgets (Magnet/Leads)
 * 2. Professional: Structured Data & High Volume (SaaS/Data)
 * 3. Enterprise: Custom Jurisdictions & Managed White-label (Infrastructure)
 */
export default function PricingPage() {
  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).$crisp) {
      (window as any).$crisp.push(['do', 'chat:open']);
    }
  };

  const plans = [
    {
      name: "Discovery",
      price: "Free",
      desc: "For individual travelers and student applicants.",
      features: [
        `Search ${VERIFIED_COUNTRY_COUNT} verified countries`,
        "Unlimited Date Discovery",
        "Embed Basic Date Widgets",
        "Cultural Deep Dives & Recipes"
      ],
      cta: "Explore Library",
      link: "/festivals"
    },
    {
      name: "Professional",
      price: "SaaS",
      desc: "For travel agencies and operations teams needing structured data.",
      features: [
        "Advanced Origin-Destination Search",
        "Full Intelligence API (5k reqs/mo)",
        "Long Weekend Bridge Analytics",
        "Source-Link Verification Export"
      ],
      cta: "Join API Preview",
      isChat: true,
      primary: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "Managed data feeds for global high-volume platforms.",
      features: [
        "Custom Jurisdictional Rules",
        "High-Volume API Rate Limits",
        "White-label Widget Design",
        "Managed 'Institutional Desk' Support"
      ],
      cta: "Chat with Sales",
      isChat: true
    }
  ];

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main className="py-24">
        <div className="container mx-auto px-6 space-y-20">
          
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
              <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">Subscription & Data Model</span>
            </div>
            <h1 className="text-4xl md:text-8xl font-headline font-bold tracking-tight text-white leading-[0.95]">
               Intelligence <br />for every scale.
            </h1>
            <p className="text-xl text-[#9AA1C0] leading-relaxed max-w-2xl mx-auto font-medium">
              We empower travelers for free and charge technical partners for high-fidelity data feeds and distribution infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative flex flex-col justify-between border-white/5 bg-[#171D3A] overflow-hidden rounded-[40px] shadow-2xl transition-all hover:border-white/10 ${plan.primary ? 'ring-2 ring-[#E8A33D] border-transparent' : ''}`}>
                {plan.primary && (
                  <div className="absolute top-0 right-0 bg-[#E8A33D] text-[#0F1428] px-6 py-2 text-[9px] font-bold uppercase tracking-widest rounded-bl-3xl">
                    Partner Choice
                  </div>
                )}
                <CardHeader className="p-10">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#E8A33D]">{plan.name}</span>
                  <CardTitle className="text-4xl mt-6 font-headline font-bold text-white">{plan.price}</CardTitle>
                  <p className="text-sm text-[#9AA1C0] mt-4 leading-relaxed font-medium">{plan.desc}</p>
                </CardHeader>
                <CardContent className="p-10 pt-0 flex-1 flex flex-col">
                  <div className="h-px bg-white/5 mb-10 w-full" />
                  <ul className="space-y-6 mb-12 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-4 text-sm font-medium text-white/90">
                        <Check className="w-4 h-4 text-[#4FD1C5] shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {plan.isChat ? (
                    <Button 
                      onClick={openChat}
                      className={cn(
                        "w-full h-14 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all active:scale-95",
                        plan.primary ? "bg-[#E8A33D] text-[#0F1428] hover:bg-white shadow-xl" : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                      )}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" /> {plan.cta}
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="w-full h-14 rounded-2xl border-white/10 hover:bg-white/5 font-bold uppercase tracking-widest text-xs text-white">
                      <Link href={plan.link!}>{plan.cta}</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* ECOSYSTEM HOOK */}
          <div className="p-12 md:p-20 rounded-[56px] border-2 border-dashed border-white/5 bg-white/[0.01] text-center space-y-10 max-w-5xl mx-auto">
             <div className="grid md:grid-cols-3 gap-8">
                {[
                   { icon: Globe, t: "Global Coverage", d: "Aggregating 92+ jurisdictions into a single normalized logic set." },
                   { icon: ShieldCheck, t: "Source Honesty", d: "Verification badges build user trust and reduce operational risk." },
                   { icon: Zap, t: "Lead Generation", d: "Free widgets act as a conversion engine for ancillary revenue." }
                ].map((item, idx) => (
                   <div key={idx} className="space-y-4">
                      <item.icon className="w-8 h-8 text-[#4FD1C5] mx-auto" />
                      <h4 className="font-bold text-white uppercase tracking-tight">{item.t}</h4>
                      <p className="text-xs text-[#9AA1C0] leading-relaxed font-medium">{item.d}</p>
                   </div>
                ))}
             </div>
             <div className="h-px bg-white/5 w-24 mx-auto" />
             <p className="text-lg text-[#9AA1C0] leading-relaxed max-w-2xl mx-auto font-medium italic">
               "We specialize in reconciling complex global calendars for student exchange, corporate MICE, and high-stakes travel platforms."
             </p>
             <button onClick={openChat} className="text-[#E8A33D] font-bold hover:underline uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-2 mx-auto">
                Discuss Custom Integration <ArrowRight className="w-4 h-4" />
             </button>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
