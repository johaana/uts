
"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ShieldCheck, 
  Users, 
  Plane, 
  Calendar,
  CheckCircle,
  Loader2,
  AlertCircle,
  MessageSquare
} from "lucide-react";
import { submitInsuranceEnquiry } from "@/app/management/actions";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import placeholderImages from "@/app/lib/placeholder-images.json";

export default function GroupInsuranceEnquiryPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    groupType: "",
    destination: "",
    startDate: "",
    endDate: "",
    groupSize: "",
    name: "",
    email: "",
    phone: "",
    message: "",
    honeypot: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.groupType || !formData.destination || !formData.startDate || !formData.endDate || !formData.groupSize) {
      toast({ title: "Incomplete Form", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitInsuranceEnquiry(formData);
      if (res.success) {
        setSubmitted(true);
        toast({ title: "Enquiry Sent", description: "Our team will contact you shortly with a custom quote." });
      } else {
        toast({ title: "Submission Failed", description: res.error, variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", description: "System unavailable. Please try again later.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
      <Header />
      
      <main className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_520px] gap-16 items-center">
            
            <div className="text-left space-y-12">
               <div className="space-y-6">
                  <div className="flex items-center gap-3 text-[#E8A33D]">
                    <ShieldCheck className="w-6 h-6" />
                    <span className="text-[12px] font-mono font-bold uppercase tracking-[0.4em]">Group Protection</span>
                  </div>
                  <h1 className="text-4xl md:text-7xl font-headline font-bold text-white leading-tight">
                    Custom protection <br /> for your cohort.
                  </h1>
                  <p className="text-xl text-[#9AA1C0] leading-relaxed max-w-xl font-medium">
                    Utsavs provides managed travel protection for organized groups. From student exchanges to corporate offsites, we handle the complexity of global coverage.
                  </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { icon: Users, t: "Volume Pricing", d: "Benefit from institutional rates for groups of 10 or more." },
                    { icon: Plane, t: "Global Coverage", d: "Comprehensive protection across 92+ jurisdictions." },
                    { icon: Calendar, t: "Event-Aware", d: "Our engine syncs with local holidays to assess risk windows." },
                    { icon: CheckCircle, t: "Verified Service", d: "Direct support for organizers and manifest management." }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-4 items-start">
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                          <f.icon className="w-5 h-5 text-[#4FD1C5]" />
                       </div>
                       <div className="space-y-1">
                          <h4 className="font-bold text-white text-sm">{f.t}</h4>
                          <p className="text-xs text-[#9AA1C0] leading-relaxed font-medium">{f.d}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <Card className="bg-[#171D3A] border-white/10 rounded-[40px] shadow-3xl overflow-hidden relative">
              {/* Background Art */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#E8A33D]/5 blur-[80px] rounded-full -mr-24 -mt-24"></div>
              
              <CardContent className="p-10 md:p-14 space-y-8 relative z-10 text-left">
                {submitted ? (
                  <div className="text-center py-20 space-y-8 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                       <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <div className="space-y-3">
                       <h3 className="text-3xl font-serif font-bold text-white">Enquiry Logged</h3>
                       <p className="text-[#9AA1C0] leading-relaxed max-w-xs mx-auto">
                         Thank you, <b>{formData.name}</b>. We have received your group details for <b>{formData.destination}</b> and will contact you shortly.
                       </p>
                    </div>
                    <Button onClick={() => setSubmitted(false)} variant="outline" className="h-14 px-10 rounded-2xl font-bold uppercase tracking-widest text-xs border-white/10 text-white hover:bg-white/5">
                       New Enquiry
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                       <h3 className="text-3xl font-serif font-bold text-white">Request a Quote</h3>
                       <p className="text-sm text-[#9AA1C0]">Fill in your group details to begin the quotation process.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Group Category</Label>
                        <Select onValueChange={(v) => setFormData({...formData, groupType: v})}>
                          <SelectTrigger className="h-12 bg-[#0F1428] border-white/10 rounded-xl">
                            <SelectValue placeholder="Who are you travelling with?" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                            <SelectItem value="travel_agency">Travel Agency / Tour Operator</SelectItem>
                            <SelectItem value="student">Student / Educational Group</SelectItem>
                            <SelectItem value="corporate">Corporate Group</SelectItem>
                            <SelectItem value="family">Family Group</SelectItem>
                            <SelectItem value="other">Other Organised Group</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Destination</Label>
                            <Input 
                              placeholder="e.g. USA, Japan" 
                              required 
                              value={formData.destination}
                              onChange={e => setFormData({...formData, destination: e.target.value})}
                              className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                            />
                         </div>
                         <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Group Size</Label>
                            <Input 
                              type="number" 
                              placeholder="Approx. count" 
                              required 
                              value={formData.groupSize}
                              onChange={e => setFormData({...formData, groupSize: e.target.value})}
                              className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                            />
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Start Date</Label>
                            <Input 
                              type="date" 
                              required 
                              value={formData.startDate}
                              onChange={e => setFormData({...formData, startDate: e.target.value})}
                              className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                            />
                         </div>
                         <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-bold text-[#6E7495]">End Date</Label>
                            <Input 
                              type="date" 
                              required 
                              value={formData.endDate}
                              onChange={e => setFormData({...formData, endDate: e.target.value})}
                              className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                            />
                         </div>
                      </div>

                      <div className="h-px bg-white/5 my-4" />

                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Organiser Name</Label>
                        <Input 
                          placeholder="Your full name" 
                          required 
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Contact Email</Label>
                          <Input 
                            type="email" 
                            placeholder="name@email.com" 
                            required 
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Phone (Optional)</Label>
                          <Input 
                            placeholder="+91..." 
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                            className="h-12 bg-[#0F1428] border-white/10 rounded-xl" 
                          />
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-3">
                         <div className="flex gap-2 text-[10px] text-[#9AA1C0] font-medium leading-relaxed">
                            <AlertCircle className="w-3 h-3 text-[#E8A33D] shrink-0 mt-0.5" />
                            <span>This is an enquiry only. Final quotations and coverage are subject to verification and policy issuance.</span>
                         </div>
                      </div>

                      {/* Honeypot Trap */}
                      <Input name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" value={formData.honeypot} onChange={e => setFormData({...formData, honeypot: e.target.value})} />

                      <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-[#E8A33D] text-[#0F1428] font-bold text-lg rounded-2xl shadow-xl active:scale-95 transition-all">
                        {isSubmitting ? <Loader2 className="animate-spin" /> : "Log Enquiry →"}
                      </Button>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
