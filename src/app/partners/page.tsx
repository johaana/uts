"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Zap, 
  Search,
  UserCheck,
  MousePointerClick,
  BarChart3,
  Loader2,
  CheckCircle,
  Palette,
  ShieldCheck,
  Code,
  ArrowRight,
  Terminal,
  Globe,
  Building2,
  Users
} from "lucide-react";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";
import { InsuranceExpressWidget } from "@/components/widgets/InsuranceExpressWidget";
import { cn } from "@/lib/utils";
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { submitPartnerApplication } from "@/app/management/actions";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

type Pathway = 'api' | 'widget' | 'institutional';

export default function PartnersPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [pathway, setPathway] = useState<Pathway>('widget');
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    website: "",
    useCase: "",
    volume: "1000",
    jurisdictions: "",
    honeypot: ""
  });

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await submitPartnerApplication({
        type: pathway,
        companyName: formData.companyName,
        contactName: formData.contactName,
        businessEmail: formData.email,
        website: formData.website,
        useCase: formData.useCase,
        estimatedVolume: Number(formData.volume),
        jurisdictions: formData.jurisdictions.split(',').map(j => j.trim()).filter(Boolean),
        honeypot: formData.honeypot
      });

      if (res.success) {
        setSubmitted(true);
        toast({ title: "Application Sent", description: "A verification link has been sent to your business email." });
      } else {
        toast({ title: "Submission Failed", description: res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: "System unavailable. Please try again later.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const funnelSteps = [
    {
      step: "01",
      title: "Attract",
      label: "The Magnet",
      desc: "Draw visitors with the world's most accurate holiday data. Users search for festival dates long before they book travel.",
      icon: Search,
      color: "text-blue-400",
      bg: "bg-blue-400/10"
    },
    {
      step: "02",
      title: "Build Trust",
      label: "The Expert",
      desc: "Our verified, source-aware data makes you the authority. Clients who trust your information, book your services.",
      icon: UserCheck,
      color: "text-purple-400",
      bg: "bg-purple-400/10"
    },
    {
      step: "03",
      title: "Meet Intent",
      label: "The Offer",
      desc: "Place travel protection exactly where the journey is planned. Meet the moment of highest intent with a single button.",
      icon: MousePointerClick,
      color: "text-[#E8A33D]",
      bg: "bg-[#E8A33D]/10"
    },
    {
      step: "04",
      title: "Grow Revenue",
      label: "The Result",
      desc: "Turn existing traffic into a high-conversion profit center. Earn on policies without managing the paperwork.",
      icon: BarChart3,
      color: "text-[#4FD1C5]",
      bg: "bg-[#4FD1C5]/10"
    }
  ];

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
      <Header />
      
      <main>
        <section className="py-20 md:py-32 border-b border-white/5 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0 opacity-40 grayscale-[20%]">
             <Image 
               src={placeholderImages.corporateHero.url} 
               fill 
               style={{ objectFit: 'cover' }} 
               alt="Partnership Background" 
               data-ai-hint="business traveler"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-[#0F1428]/95 via-[#0F1428]/40 to-[#0F1428]" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-[1fr_480px] gap-12 items-center">
              <div className="text-left space-y-8">
                 <div className="flex items-center gap-3 text-[#E8A33D]">
                   <Zap className="w-5 h-5 fill-current" />
                   <span className="text-[12px] font-mono font-bold uppercase tracking-[0.4em]">Partner Lifecycle Engine</span>
                 </div>
                 <h1 className="text-5xl md:text-8xl font-headline font-medium tracking-tighter leading-[0.95] text-white">
                   Verified data. <br />Integrated fast.
                 </h1>
                 <p className="text-xl text-[#9AA1C0] leading-relaxed max-w-2xl font-medium text-left">
                   Choose your pathway to global holiday intelligence. From no-code widgets to full-stack API integration.
                 </p>
                 
                 <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                       <Palette className="w-4 h-4 text-[#4FD1C5]" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[#9AA1C0]">No-Code Widgets</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                       <Terminal className="w-4 h-4 text-[#E8A33D]" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[#9AA1C0]">Developer API</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                       <Building2 className="w-4 h-4 text-purple-400" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[#9AA1C0]">Institutional Desk</span>
                    </div>
                 </div>
              </div>

              <Card className="bg-[#171D3A]/80 backdrop-blur-2xl border-white/10 rounded-[40px] shadow-3xl overflow-hidden">
                <CardContent className="p-10 space-y-8 text-left">
                  {submitted ? (
                    <div className="text-center py-12 space-y-6">
                       <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                          <CheckCircle className="w-8 h-8 text-green-500" />
                       </div>
                       <div className="space-y-2">
                          <h3 className="text-2xl font-serif font-bold text-white">Application Received</h3>
                          <p className="text-sm text-[#9AA1C0] leading-relaxed">
                            We've sent a verification link to <b>{formData.email}</b>.<br/> 
                            Please confirm your email to continue.
                          </p>
                       </div>
                       <Button onClick={() => setSubmitted(false)} variant="outline" className="h-12 px-8 rounded-xl text-xs font-bold uppercase tracking-widest border-white/10 text-white hover:bg-white/5">
                          New Application
                       </Button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-serif font-bold text-white">Onboarding Application</h3>
                        <div className="flex gap-2 p-1 bg-[#0F1428] rounded-xl">
                           {(['widget', 'api', 'institutional'] as Pathway[]).map(t => (
                             <button 
                               key={t}
                               onClick={() => setPathway(t)}
                               className={cn(
                                 "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all",
                                 pathway === t ? "bg-white text-[#0F1428]" : "text-[#6E7495] hover:text-white"
                               )}
                             >
                               {t}
                             </button>
                           ))}
                        </div>
                      </div>

                      <form onSubmit={handleApply} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                              <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Company Name</Label>
                              <Input 
                                placeholder="Agency Ltd" 
                                required 
                                value={formData.companyName}
                                onChange={e => setFormData({...formData, companyName: e.target.value})}
                                className="bg-[#0F1428] border-white/10 h-12 rounded-xl" 
                              />
                           </div>
                           <div className="space-y-2">
                              <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Contact Name</Label>
                              <Input 
                                placeholder="Jane Doe" 
                                required 
                                value={formData.contactName}
                                onChange={e => setFormData({...formData, contactName: e.target.value})}
                                className="bg-[#0F1428] border-white/10 h-12 rounded-xl" 
                              />
                           </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Business Email</Label>
                          <Input 
                            type="email" 
                            placeholder="jane@company.com" 
                            required 
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Company Website</Label>
                          <Input 
                            placeholder="https://agency.com" 
                            required 
                            value={formData.website}
                            onChange={e => setFormData({...formData, website: e.target.value})}
                            className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                          />
                        </div>

                        {pathway === 'api' && (
                          <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                             <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Intended Use Case</Label>
                                <Input 
                                  placeholder="e.g. Flight booking engine integration" 
                                  required 
                                  value={formData.useCase}
                                  onChange={e => setFormData({...formData, useCase: e.target.value})}
                                  className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                                />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                   <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Estimated Monthly Vol.</Label>
                                   <Input 
                                      type="number" 
                                      value={formData.volume}
                                      onChange={e => setFormData({...formData, volume: e.target.value})}
                                      className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                                   />
                                </div>
                                <div className="space-y-2">
                                   <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Target Jurisdictions</Label>
                                   <Input 
                                      placeholder="e.g. IN, US, UK" 
                                      value={formData.jurisdictions}
                                      onChange={e => setFormData({...formData, jurisdictions: e.target.value})}
                                      className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                                   />
                                </div>
                             </div>
                          </div>
                        )}

                        {pathway === 'institutional' && (
                          <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                             <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-xl">
                                <p className="text-[10px] text-purple-400 font-medium leading-relaxed">
                                   <ShieldCheck className="w-3 h-3 inline mr-1" />
                                   Institutional requests are handled via our Internal Desk to ensure strict PII compliance. No data is shared with 3rd party APIs.
                                </p>
                             </div>
                             <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Bulk Requirement Details</Label>
                                <Input 
                                  placeholder="Briefly describe your group or institutional needs" 
                                  required 
                                  value={formData.useCase}
                                  onChange={e => setFormData({...formData, useCase: e.target.value})}
                                  className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                                />
                             </div>
                          </div>
                        )}

                        {/* Honeypot Trap */}
                        <Input 
                            name="honeypot"
                            className="hidden"
                            tabIndex={-1}
                            autoComplete="off"
                            value={formData.honeypot}
                            onChange={e => setFormData({...formData, honeypot: e.target.value})}
                        />

                        <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-[#E8A33D] text-[#0F1428] font-bold text-lg rounded-2xl shadow-xl active:scale-95 transition-all">
                          {isSubmitting ? <Loader2 className="animate-spin" /> : (pathway === 'api' ? "Request API Sandbox" : "Submit Application")}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* REVENUE BRIDGE */}
        <section className="py-24 border-b border-white/5">
           <div className="container mx-auto px-4">
              <div className="max-w-3xl mb-16 space-y-4 text-left">
                 <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">THE REVENUE BRIDGE</div>
                 <h2 className="text-3xl md:text-5xl font-headline font-bold">From searches to sales.</h2>
                 <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                   Turn your website from an information desk into a profit center. 
                   Every date lookup is an opportunity for a trust-based policy sale.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                 {funnelSteps.map((s) => (
                   <div key={s.step} className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6 group hover:border-[#E8A33D]/30 transition-all text-left">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", s.bg)}>
                         <s.icon className={cn("w-6 h-6", s.color)} />
                      </div>
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#6E7495]">{s.step} · {s.label}</span>
                        <h4 className="text-xl font-bold text-white">{s.title}</h4>
                        <p className="text-sm text-[#9AA1C0] leading-relaxed font-medium">{s.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* WIDGET CUSTOMIZATION ADVANTAGE */}
        <section className="py-24 bg-white/[0.01]">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10 text-left">
                 <div className="space-y-4">
                    <h2 className="text-3xl md:text-5xl font-headline font-medium tracking-tight">The "No-Code" Advantage.</h2>
                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                      Deploy our verified engine on your own site. Once approved, your widget goes live in minutes with a simple embed snippet and full design configuration.
                    </p>
                 </div>
                 
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <Palette className="w-5 h-5 text-[#4FD1C5] mt-1" />
                       <p className="text-sm text-[#F4F1E8] font-medium leading-relaxed"><span className="font-bold">Fully Customizable:</span> Configure primary colors and themes in your portal to match your website design perfectly.</p>
                    </div>
                    <div className="flex items-start gap-4">
                       <CheckCircle className="w-5 h-5 text-[#4FD1C5] mt-1" />
                       <p className="text-sm text-[#F4F1E8] font-medium leading-relaxed"><span className="font-bold">Instant Deployment:</span> Copy-paste an embed snippet to go live after approval.</p>
                    </div>
                    <div className="flex items-start gap-4">
                       <ShieldCheck className="w-5 h-5 text-[#4FD1C5] mt-1" />
                       <p className="text-sm text-[#F4F1E8] font-medium leading-relaxed"><span className="font-bold">Managed Privacy:</span> High-value bulk manifests (Students, Sports) are handled via our Internal Desk to protect customer privacy.</p>
                    </div>
                 </div>

                 {/* TECHNICAL BRIDGE */}
                 <div className="pt-10 border-t border-white/5 space-y-6">
                    <div className="flex items-center gap-3 text-[#E8A33D]">
                       <Code className="w-5 h-5" />
                       <h3 className="text-xl font-bold font-headline">Technical Integration</h3>
                    </div>
                    <p className="text-[#9AA1C0] font-medium leading-relaxed max-w-lg">
                       Building your own UI or scheduling system? Our high-precision data is available via a structured JSON API for technical partners.
                    </p>
                    <Link href="/api">
                       <button className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8A33D] hover:translate-x-2 transition-transform">
                          Explore API Documentation <ArrowRight className="w-4 h-4" />
                       </button>
                    </Link>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                 <div className="absolute -inset-10 bg-[#E8A33D]/5 blur-[80px] rounded-full"></div>
                 <div className="relative z-10 space-y-4">
                    <p className="text-[10px] font-mono font-bold text-[#E8A33D] uppercase tracking-widest text-center opacity-60">Date Intelligence</p>
                    <DateIntelWidget className="w-full" />
                 </div>
                 <div className="relative z-10 space-y-4 pt-12 md:pt-24">
                    <p className="text-[10px] font-mono font-bold text-[#4FD1C5] uppercase tracking-widest text-center opacity-60">Insurance Express</p>
                    <InsuranceExpressWidget className="w-full" />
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