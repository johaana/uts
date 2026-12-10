
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Users, 
  FileText, 
  ShieldCheck, 
  Activity, 
  Loader2,
  Lock,
  LogOut,
  Globe,
  Mail,
  Target,
  Clock,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  MoreVertical,
  CheckCircle,
  Calendar,
  PriorityHigh,
  Star,
  Trash2,
  ExternalLink,
  RefreshCw,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { getFirestore, useCollection, useUser, getAuth } from "@/firebase";
import { collection, doc, getDoc, query, orderBy } from "firebase/firestore";
import { sendSignInLinkToEmail, signOut } from "firebase/auth";
import { 
  updateLeadDetails,
  retryLeadEmail
} from "./actions";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import { format, startOfToday, addDays, isAfter, isBefore, isSameDay, parseISO } from "date-fns";
import { BUSINESS_EMAIL } from "@/lib/constants";

type Tab = 'sales' | 'radar' | 'portfolio' | 'performance' | 'service' | 'widgets' | 'agencies' | 'institutional' | 'applications' | 'users';

const STATUS_OPTIONS = ["new", "contacted", "qualified", "demo", "proposal", "negotiation", "won", "lost"];
const PRIORITY_OPTIONS = ["low", "medium", "high"];

export default function ManagementPortalPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const auth = getAuth();
  const db = getFirestore();

  const [activeTab, setActiveTab] = useState<Tab>('radar');
  const [portalRole, setPortalRole] = useState<'admin' | 'agency_owner' | 'agency_staff' | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [vCount, setVCount] = useState(0);
  const [radarEvents, setRadarEvents] = useState<any[]>([]);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  // Lead UI state
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [isUpdatingLead, setIsUpdatingLead] = useState(false);
  const [newNote, setNewNote] = useState("");

  const resolvePermissions = async () => {
    if (!user || !db) return;
    setIsSyncing(true);
    try {
      const token = await user.getIdToken();
      const result = await user.getIdTokenResult(true);
      const role = result.claims.role as any;
      setPortalRole(role || null);

      const res = await fetch('/api/v1/intelligence/all', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setVCount(verifiedCountryCount(data.rules));
        const today = startOfToday();
        const limitDate = addDays(today, 30);
        setRadarEvents(data.records.filter((r: any) => {
          const d = new Date(r.date + 'T00:00:00');
          return (isAfter(d, today) || isSameDay(d, today)) && d <= limitDate;
        }));
      }
    } catch (err) {
      console.error("Management Portal Error:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (user && db) resolvePermissions();
  }, [user, db]);

  const leadsQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "leads"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);
  const { data: leads } = useCollection(leadsQuery);

  const stats = useMemo(() => {
    if (!leads) return { new: 0, total: 0, followUp: 0, qualified: 0, won: 0, overdue: 0 };
    const today = startOfToday();
    return {
      total: leads.length,
      new: leads.filter(l => l.status === 'new').length,
      qualified: leads.filter(l => l.status === 'qualified').length,
      won: leads.filter(l => l.status === 'won').length,
      followUp: leads.filter(l => l.nextFollowUp && isSameDay(parseISO(l.nextFollowUp), today)).length,
      overdue: leads.filter(l => l.nextFollowUp && isBefore(parseISO(l.nextFollowUp), today) && l.status !== 'won' && l.status !== 'lost').length
    };
  }, [leads]);

  const handleUpdateLead = async () => {
    if (!selectedLead || !user) return;
    setIsUpdatingLead(true);
    try {
      const token = await user.getIdToken();
      const res = await updateLeadDetails(token, selectedLead.id, {
        status: selectedLead.status,
        priority: selectedLead.priority,
        nextFollowUp: selectedLead.nextFollowUp,
        note: newNote.trim() || undefined
      });
      if (res.success) {
        toast({ title: "Lead Updated" });
        setNewNote("");
      } else {
        toast({ title: "Update Failed", description: res.error, variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", variant: "destructive" });
    } finally {
      setIsUpdatingLead(false);
    }
  };

  const handleRetryEmail = async (type: 'customer' | 'owner') => {
    if (!selectedLead || !user) return;
    try {
      const token = await user.getIdToken();
      const res = await retryLeadEmail(token, selectedLead.id, type);
      if (res.success) {
        toast({ title: "Email Sent", description: `Status: ${res.status}` });
      } else {
        toast({ title: "Email Failed", description: res.error || "Check transport config", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-[#0F1428]"><Loader2 className="animate-spin text-[#E8A33D]" /></div>;

  if (!user) {
    return (
      <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
           <Card className="w-full max-w-md bg-[#171D3A] border-white/10 shadow-2xl rounded-[32px] overflow-hidden text-left">
              <div className="p-10 space-y-8">
                 {linkSent ? (
                    <div className="text-center space-y-6 animate-in zoom-in-95 duration-500">
                       <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
                          <Target className="w-8 h-8 text-blue-400" />
                       </div>
                       <div className="space-y-3">
                          <h2 className="text-3xl font-serif font-bold">Check your email</h2>
                          <p className="text-sm text-[#9AA1C0] leading-relaxed">We've sent an access link to <b>{loginEmail}</b>.</p>
                       </div>
                       <Button onClick={() => setIsLinkSent(false)} variant="ghost" className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest">Change email</Button>
                    </div>
                 ) : (
                    <>
                      <div className="text-center space-y-3">
                         <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10">
                            <Lock className="w-8 h-8 text-[#E8A33D]" />
                         </div>
                         <h2 className="text-3xl font-serif font-bold">Partner Access</h2>
                         <p className="text-sm text-[#9AA1C0]">Secure login for Utsavs administrators and partners.</p>
                      </div>
                      <form onSubmit={(e) => { e.preventDefault(); setIsSendingLink(true); sendSignInLinkToEmail(auth, loginEmail, { url: window.location.href, handleCodeInApp: true }).then(() => { window.localStorage.setItem('emailForSignIn', loginEmail); setIsLinkSent(true); }).catch(err => toast({ title: "Error", description: err.message, variant: "destructive" })).finally(() => setIsSendingLink(false)); }} className="space-y-6">
                         <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Professional Email</Label>
                            <Input type="email" placeholder="name@agency.com" required value={loginEmail} onChange={e => setLoginEmail(e.currentTarget.value)} className="h-14 bg-[#0F1428] border-white/10 focus:ring-0 rounded-xl" />
                         </div>
                         <Button type="submit" disabled={isSendingLink} className="w-full h-14 bg-[#E8A33D] text-black font-bold rounded-xl transition-all">
                            {isSendingLink ? <Loader2 className="animate-spin" /> : "Send Access Link"}
                         </Button>
                      </form>
                    </>
                 )}
              </div>
           </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col relative">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-6 max-w-7xl space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#4FD1C5]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">{portalRole?.toUpperCase()} Command Center</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase tracking-tighter">Business Operations</h1>
              <p className="text-[#9AA1C0] font-medium">{user.email}</p>
            </div>
            <Button variant="ghost" onClick={() => signOut(auth)} className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest"><LogOut className="mr-2 h-3.5 w-3.5" /> Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-12">
            <aside className="space-y-1">
               {[
                 { id: 'sales', label: 'Sales & Desk', icon: Target, hidden: portalRole !== 'admin' },
                 { id: 'radar', label: 'Operational Radar', icon: Activity },
                 { id: 'applications', label: 'Onboarding', icon: FileText, hidden: portalRole !== 'admin' },
                 { id: 'agencies', label: 'Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'portfolio', label: 'Ledger', icon: DollarSign },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:text-white")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-12 text-left">
              {activeTab === 'sales' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">New Enquiries</p>
                        <p className="text-3xl font-serif font-bold text-white">{stats.new}</p>
                     </Card>
                     <Card className={cn("bg-[#171D3A] border-white/5 p-6 space-y-2", stats.overdue > 0 && "ring-1 ring-red-500/40")}>
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Overdue Action</p>
                        <p className={cn("text-3xl font-serif font-bold", stats.overdue > 0 ? "text-red-400" : "text-white")}>{stats.overdue}</p>
                     </Card>
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Due Today</p>
                        <p className="text-3xl font-serif font-bold text-[#4FD1C5]">{stats.followUp}</p>
                     </Card>
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Conversion Rate</p>
                        <p className="text-3xl font-serif font-bold text-white">{stats.total > 0 ? Math.round((stats.won / stats.total) * 100) : 0}%</p>
                     </Card>
                  </div>

                  <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">
                    <div className="space-y-4">
                       <h2 className="text-xl font-serif font-bold mb-4">Lead Inbox</h2>
                       <div className="grid gap-3">
                          {leads?.map((lead: any) => (
                            <Card 
                              key={lead.id} 
                              onClick={() => setSelectedLead({ ...lead })}
                              className={cn(
                                "bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/40 transition-all p-5 cursor-pointer flex flex-col sm:flex-row justify-between items-center gap-4 group",
                                selectedLead?.id === lead.id && "ring-1 ring-[#E8A33D] border-transparent"
                              )}
                            >
                               <div className="flex-1 space-y-1.5 text-left w-full">
                                  <div className="flex items-center gap-3">
                                     <h4 className="text-base font-bold text-white">{lead.companyName}</h4>
                                     <Badge variant="outline" className={cn("text-[8px] uppercase", lead.status === 'new' ? "bg-blue-500/10 text-blue-400" : "bg-white/5 text-[#6E7495]")}>{lead.status}</Badge>
                                     {lead.priority === 'high' && <Star className="w-3 h-3 text-[#E8A33D] fill-current" />}
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#9AA1C0] font-medium">
                                     <span className="flex items-center gap-1.5 uppercase tracking-wider">{lead.category}</span>
                                     <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {lead.createdAt ? format(lead.createdAt.toDate(), "d MMM") : "..."}</span>
                                     {lead.nextFollowUp && (
                                       <span className={cn(
                                         "flex items-center gap-1 px-1.5 rounded",
                                         isBefore(parseISO(lead.nextFollowUp), startOfToday()) ? "bg-red-500/10 text-red-400" : "bg-green-500/10 text-green-400"
                                       )}>
                                         <Calendar className="w-2.5 h-2.5" /> {format(parseISO(lead.nextFollowUp), "d MMM")}
                                       </span>
                                     )}
                                  </div>
                               </div>
                               <ArrowRight className="w-4 h-4 text-[#6E7495] group-hover:translate-x-1 transition-transform" />
                            </Card>
                          ))}
                       </div>
                    </div>

                    <div className="lg:sticky lg:top-28">
                       {selectedLead ? (
                         <Card className="bg-[#171D3A] border-white/10 overflow-hidden shadow-2xl animate-in slide-in-from-right-4 duration-500">
                            <div className="p-6 border-b border-white/5 bg-white/5 flex justify-between items-center">
                               <h3 className="text-lg font-bold">Enquiry Detail</h3>
                               <button onClick={() => setSelectedLead(null)} className="text-[#6E7495] hover:text-white"><X className="w-5 h-5" /></button>
                            </div>
                            <CardContent className="p-8 space-y-8">
                               <div className="space-y-4">
                                  <div className="space-y-1">
                                     <p className="text-[10px] uppercase font-bold text-[#6E7495] tracking-widest">Contact Information</p>
                                     <h4 className="text-xl font-serif font-bold">{selectedLead.contactName}</h4>
                                     <a href={`mailto:${selectedLead.email}?subject=Re: Your enquiry to Utsavs`} className="text-sm text-[#E8A33D] hover:underline flex items-center gap-2">
                                       <Mail className="w-3.5 h-3.5" /> {selectedLead.email}
                                     </a>
                                  </div>
                                  
                                  <div className="p-4 bg-[#0F1428] rounded-xl text-sm leading-relaxed whitespace-pre-wrap italic text-[#9AA1C0]">
                                    "{selectedLead.description}"
                                  </div>
                               </div>

                               <div className="h-px bg-white/5" />

                               <div className="space-y-6">
                                  <div className="grid grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                        <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Status</Label>
                                        <select 
                                          value={selectedLead.status} 
                                          onChange={e => setSelectedLead({...selectedLead, status: e.target.value})}
                                          className="w-full bg-[#0F1428] border-white/10 rounded-lg h-10 px-3 text-xs text-white"
                                        >
                                           {STATUS_OPTIONS.map(o => <option key={m} value={o}>{o.toUpperCase()}</option>)}
                                        </select>
                                     </div>
                                     <div className="space-y-2">
                                        <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Priority</Label>
                                        <select 
                                          value={selectedLead.priority} 
                                          onChange={e => setSelectedLead({...selectedLead, priority: e.target.value})}
                                          className="w-full bg-[#0F1428] border-white/10 rounded-lg h-10 px-3 text-xs text-white"
                                        >
                                           {PRIORITY_OPTIONS.map(o => <option key={o} value={o}>{o.toUpperCase()}</option>)}
                                        </select>
                                     </div>
                                  </div>

                                  <div className="space-y-2">
                                     <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Next Follow-Up</Label>
                                     <input 
                                       type="date" 
                                       value={selectedLead.nextFollowUp || ""} 
                                       onChange={e => setSelectedLead({...selectedLead, nextFollowUp: e.target.value})}
                                       className="w-full bg-[#0F1428] border-white/10 rounded-lg h-10 px-3 text-xs text-white"
                                     />
                                  </div>

                                  <div className="space-y-2">
                                     <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Add Internal Note</Label>
                                     <textarea 
                                       value={newNote}
                                       onChange={e => setNewNote(e.target.value)}
                                       placeholder="Record outreach or proposal details..."
                                       className="w-full bg-[#0F1428] border-white/10 rounded-xl p-4 text-xs text-white min-h-[100px]"
                                     />
                                  </div>

                                  <Button onClick={handleUpdateLead} disabled={isUpdatingLead} className="w-full h-12 bg-[#E8A33D] text-[#0F1428] font-bold uppercase tracking-widest text-[10px] rounded-xl">
                                     {isUpdatingLead ? <Loader2 className="animate-spin" /> : "Save Changes"}
                                  </Button>
                               </div>

                               <div className="space-y-4 pt-4 border-t border-white/5">
                                  <p className="text-[10px] uppercase font-bold text-[#6E7495]">Email Deliverability</p>
                                  <div className="space-y-3">
                                     <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-3">
                                          <Mail className="w-3.5 h-3.5 text-[#6E7495]" />
                                          <span className="text-[11px] font-medium">Customer Ack.</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Badge variant="outline" className="text-[8px] uppercase">{selectedLead.emailStatus?.customerAcknowledged}</Badge>
                                          <button onClick={() => handleRetryEmail('customer')} className="p-1 hover:bg-white/10 rounded"><RefreshCw className="w-3 h-3 text-[#E8A33D]" /></button>
                                        </div>
                                     </div>
                                     <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-3">
                                          <ShieldCheck className="w-3.5 h-3.5 text-[#6E7495]" />
                                          <span className="text-[11px] font-medium">Owner Notify</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Badge variant="outline" className="text-[8px] uppercase">{selectedLead.emailStatus?.ownerNotified}</Badge>
                                          <button onClick={() => handleRetryEmail('owner')} className="p-1 hover:bg-white/10 rounded"><RefreshCw className="w-3 h-3 text-[#E8A33D]" /></button>
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               {selectedLead.internalNotes?.length > 0 && (
                                 <div className="space-y-4 pt-4 border-t border-white/5">
                                    <p className="text-[10px] uppercase font-bold text-[#6E7495]">Activity Log</p>
                                    <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                                       {selectedLead.internalNotes.map((n: any, idx: number) => (
                                         <div key={idx} className="p-3 bg-white/[0.02] rounded-lg border border-white/5 space-y-1">
                                            <p className="text-[11px] text-white/90">{n.note}</p>
                                            <p className="text-[9px] text-[#6E7495] font-mono">{format(parseISO(n.timestamp), "d MMM, HH:mm")}</p>
                                         </div>
                                       ))}
                                    </div>
                                 </div>
                               )}
                            </CardContent>
                         </Card>
                       ) : (
                         <div className="p-12 border-2 border-dashed border-white/5 rounded-[40px] text-center space-y-4 opacity-40 h-full flex flex-col justify-center">
                            <Target className="w-12 h-12 mx-auto" />
                            <div className="space-y-1">
                               <h3 className="font-serif text-lg font-bold">Select a lead</h3>
                               <p className="text-xs">Select an enquiry from the inbox to manage its lifecycle.</p>
                            </div>
                         </div>
                       )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'radar' && (
                <div className="space-y-10 animate-in fade-in duration-500">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Operational Radar</h2>
                      <p className="text-[#9AA1C0]">Verified planning signals for {vCount} jurisdictions in the next 30 days.</p>
                   </div>
                   <div className="grid md:grid-cols-2 gap-6">
                      {radarEvents.length > 0 ? radarEvents.map((event, idx) => (
                        <Card key={idx} className="bg-[#171D3A] border-white/10 p-6 space-y-4 hover:border-[#4FD1C5]/30 transition-all shadow-xl">
                           <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-[9px] uppercase border-white/10 text-[#6E7495] tracking-widest">{event.category}</Badge>
                              <span className="text-[10px] font-mono text-[#6E7495] font-bold">{event.date}</span>
                           </div>
                           <h3 className="text-xl font-bold text-white">{event.name}</h3>
                           <p className="text-xs text-[#9AA1C0] leading-relaxed italic border-l-2 border-[#4FD1C5] pl-3">"{event.consequences.implication}"</p>
                        </Card>
                      )) : (
                        <div className="col-span-2 py-20 text-center opacity-40">
                           <Clock className="w-10 h-10 mx-auto mb-4" />
                           <p className="text-sm">No high-impact signals detected.</p>
                        </div>
                      )}
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
