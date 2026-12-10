"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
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
  Plus, 
  Activity, 
  CheckCircle, 
  Loader2,
  Lock,
  LogOut,
  Globe,
  RefreshCw,
  Copy,
  Search,
  DollarSign,
  LifeBuoy,
  History,
  BarChart3,
  TrendingUp,
  Palette,
  Ban,
  Settings2,
  Trash2,
  UserPlus,
  ChevronDown,
  ChevronUp,
  MapPin,
  ExternalLink,
  Clock,
  AlertTriangle,
  X,
  Eye,
  Key,
  Building2,
  FileUp,
  AlertCircle,
  FileSpreadsheet,
  Mail,
  Filter,
  Check,
  Send,
  Star,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { getFirestore, useCollection, useUser, getAuth } from "@/firebase";
import { collection, doc, getDoc, query, where, orderBy, limit } from "firebase/firestore";
import { isSignInWithEmailLink, signInWithEmailLink, sendSignInLinkToEmail, signOut } from "firebase/auth";
import { 
  revokeAgencyWidget, 
  rotateAgencyWidget, 
  approveAgency,
  suspendAgency,
  createSupportRequest,
  updateSupportRequestStatus,
  updateAgencyDomains,
  createAgencyUser,
  createInstitutionalInquiry,
  updateInquiryStatus,
  updateApplicationStatus,
  promoteToAgency,
  createInvitation,
  syncUserClaims,
  revokeInvitation,
  issueSandboxCredentials,
  updateLeadStatus
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";
import { BUSINESS_EMAIL } from "@/lib/constants";

type Tab = 'sales' | 'radar' | 'portfolio' | 'performance' | 'manual_sales' | 'service' | 'widgets' | 'agencies' | 'institutional' | 'applications' | 'users';

export default function ManagementPortalPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const auth = getAuth();
  const db = getFirestore();

  const [activeTab, setActiveTab] = useState<Tab>('radar');
  const [portalRole, setPortalRole] = useState<'admin' | 'agency_owner' | 'agency_staff' | null>(null);
  const [assignedAgencyId, setAssignedAgencyId] = useState<string | null>(null);
  const [agencyData, setAgencyData] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [vCount, setVCount] = useState(0);
  const [allRules, setAllRules] = useState<any[]>([]);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  const [revealedSecret, setRevealedSecret] = useState<string | null>(null);
  const [revealedToken, setRevealedToken] = useState<string | null>(null);
  const [radarEvents, setRadarEvents] = useState<any[]>([]);

  const resolvePermissions = async () => {
    if (!user || !db) return;
    setIsSyncing(true);
    try {
      const token = await user.getIdToken();
      const result = await user.getIdTokenResult(true);
      const role = result.claims.role as any;
      const aId = result.claims.agencyId as any;
      
      setPortalRole(role || null);
      setAssignedAgencyId(aId || null);

      if (aId) {
        const aSnap = await getDoc(doc(db, "agencies", aId));
        if (aSnap.exists()) {
            setAgencyData(aSnap.data());
        }
      }
      
      const res = await fetch('/api/v1/intelligence/all', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setVCount(verifiedCountryCount(data.rules));
        setAllRules(data.rules);
        
        const today = startOfToday();
        const limitDate = addDays(today, 30);
        setRadarEvents(data.records.filter((r: any) => {
          const d = new Date(r.date + 'T00:00:00');
          return isAfter(d, today) && d <= limitDate;
        }));
      }

    } catch (err) {
      console.error("Management Portal Error:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (user && db) {
      resolvePermissions();
    }
  }, [user, db]);

  // Lead Collection for Sales Desk
  const leadsQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "leads"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);
  const { data: leads } = useCollection(leadsQuery);

  const appQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "partner_applications"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);
  const { data: applications } = useCollection(appQuery);

  const stats = useMemo(() => {
    if (!leads) return { new: 0, followUp: 0, qualified: 0 };
    return {
      new: leads.filter(l => l.status === 'new').length,
      qualified: leads.filter(l => l.status === 'qualified').length,
      followUp: leads.filter(l => l.nextFollowUp && isAfter(new Date(), new Date(l.nextFollowUp))).length
    };
  }, [leads]);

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
                          <Send className="w-8 h-8 text-blue-400" />
                       </div>
                       <div className="space-y-3">
                          <h2 className="text-3xl font-serif font-bold">Check your email</h2>
                          <p className="text-sm text-[#9AA1C0] leading-relaxed">
                            We've sent an access link to <b>{loginEmail}</b>. Click the link to securely sign in to your dashboard.
                          </p>
                       </div>
                       <Button onClick={() => setIsLinkSent(false)} variant="ghost" className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest">Use a different email</Button>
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
                            <p className="text-[10px] text-[#6E7495] italic">Note: Only pre-authorized accounts can access internal data.</p>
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
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase tracking-tighter">Network Alpha</h1>
              <p className="text-[#9AA1C0] font-medium">{user.email}</p>
            </div>
            <Button variant="ghost" onClick={() => signOut(auth)} className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest"><LogOut className="mr-2 h-3.5 w-3.5" /> Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-12">
            <aside className="space-y-1">
               {[
                 { id: 'sales', label: 'Sales & Desk', icon: Target, hidden: portalRole !== 'admin' },
                 { id: 'radar', label: 'Operational Radar', icon: Activity },
                 { id: 'applications', label: 'Partnership Inbox', icon: Mail, hidden: portalRole !== 'admin' },
                 { id: 'users', label: 'Identity & Access', icon: Users, hidden: portalRole !== 'admin' },
                 { id: 'agencies', label: 'Distribution Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'institutional', label: 'Institutional Desk', icon: Building2 },
                 { id: 'portfolio', label: 'Policy Ledger', icon: FileText },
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
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Follow-ups</p>
                        <p className="text-3xl font-serif font-bold text-[#E8A33D]">{stats.followUp}</p>
                     </Card>
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Qualified</p>
                        <p className="text-3xl font-serif font-bold text-[#4FD1C5]">{stats.qualified}</p>
                     </Card>
                     <Card className="bg-[#171D3A] border-white/5 p-6 space-y-2">
                        <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Awaiting Proposal</p>
                        <p className="text-3xl font-serif font-bold text-white">{leads?.filter(l => l.status === 'demo').length || 0}</p>
                     </Card>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <h2 className="text-2xl font-serif font-bold">Incoming Enquiries</h2>
                       <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="bg-white/5 border-white/10 text-[9px] uppercase font-bold tracking-widest h-8 rounded-lg">Export CSV</Button>
                       </div>
                    </div>

                    <div className="grid gap-3">
                       {leads?.map((lead: any) => (
                         <Card key={lead.id} className="bg-[#171D3A] border-white/5 hover:border-white/15 transition-all p-6 flex flex-col md:flex-row justify-between items-center gap-6 group">
                            <div className="flex-1 space-y-2 text-left">
                               <div className="flex items-center gap-3">
                                  <h4 className="text-lg font-bold text-white">{lead.companyName}</h4>
                                  <Badge variant="outline" className={cn("text-[9px] uppercase", lead.status === 'new' ? "bg-blue-500/10 text-blue-400" : "bg-green-500/10 text-green-400")}>{lead.status}</Badge>
                               </div>
                               <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9AA1C0] font-medium">
                                  <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> {lead.email}</span>
                                  <span className="flex items-center gap-1.5"><Zap className="w-3 h-3" /> {lead.category.toUpperCase()}</span>
                                  <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {lead.createdAt ? format(lead.createdAt.toDate(), "d MMM") : "..."}</span>
                               </div>
                            </div>
                            <div className="flex items-center gap-4 shrink-0">
                               <Button variant="ghost" onClick={() => alert(JSON.stringify(lead, null, 2))} className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] group-hover:text-white">View Detail</Button>
                               <Button size="sm" className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] uppercase tracking-widest h-9 px-6 rounded-lg">Action →</Button>
                            </div>
                         </Card>
                       ))}
                       {(!leads || leads.length === 0) && (
                         <div className="py-20 text-center opacity-40 border-2 border-dashed border-white/10 rounded-3xl">
                            <Target className="w-10 h-10 mx-auto mb-3" />
                            <p className="text-sm">No enquiries in the desk.</p>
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
