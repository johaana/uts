
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Users, 
  FileText, 
  ShieldCheck, 
  Plus, 
  Activity, 
  CheckCircle2, 
  Loader2,
  Lock,
  LogOut,
  AlertCircle,
  Code,
  Globe,
  RefreshCw,
  Copy,
  MessageSquare,
  Search,
  ChevronDown,
  Info,
  Calendar,
  Zap,
  Handshake,
  DollarSign,
  LifeBuoy,
  Clock,
  History,
  ChevronUp,
  Download,
  BarChart3,
  TrendingUp,
  FileSpreadsheet,
  Palette,
  FileBox,
  HelpCircle,
  Trophy,
  Layers,
  ArrowRight,
  ExternalLink,
  Ban,
  MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { getFirestore, useCollection, useUser, getAuth } from "@/firebase";
import { collection, doc, getDoc, query, where, orderBy, limit } from "firebase/firestore";
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signOut } from "firebase/auth";
import { 
  requestAgencyOnboarding, 
  createAgencyWidget, 
  revokeAgencyWidget, 
  rotateAgencyWidget, 
  updateSupportRequestStatus,
  approveAgency,
  suspendAgency,
  queryFutureIntel,
  updateAgencyBranding,
  updateAgencyDomains,
  createSupportRequest
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { allEvents } from "@/lib/festival-data";
import { format, startOfToday, addDays, isAfter, getDay } from "date-fns";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies' | 'team';

export default function ManagementPortalPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const auth = getAuth();
  const db = getFirestore();

  const [activeTab, setActiveTab] = useState<Tab>('radar');
  const [portalRole, setPortalRole] = useState<'admin' | 'agency_owner' | 'agency_staff' | null>(null);
  const [assignedAgencyId, setAssignedAgencyId] = useState<string | null>(null);
  const [agencyData, setAgencyData] = useState<any>(null);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  // Radar Planning Search
  const [isPlanning, setIsPlanning] = useState(false);
  const [planSearch, setPlanSearch] = useState({ country: 'IN', date: format(addDays(startOfToday(), 365), "yyyy-MM-dd"), purpose: 'travel' as any });
  const [planResult, setPlanResult] = useState<any>(null);

  // Customization State
  const [customColor, setCustomColor] = useState("#E8A33D");
  const [isSavingColor, setIsSavingColor] = useState(false);

  // Manual Sales States
  const [salesMode, setSalesMode] = useState<'individual' | 'institutional'>('individual');
  const [isIssuing, setIsIssuing] = useState(false);
  const [isFetchingQuotes, setIsFetchingQuotes] = useState(false);
  const [availablePlans, setAvailablePlans] = useState<NormalizedPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<NormalizedPlan | null>(null);
  const [salesFormData, setSalesFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    passport: "",
    dob: "",
    age: "25",
    categoryId: "CT_01",
    startDate: format(addDays(startOfToday(), 7), "yyyy-MM-dd"),
    duration: "15",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    nomineeName: "",
    nomineeRelation: "Spouse",
    gender: "Male"
  });

  const [expandedPolicyId, setExpandedPolicyId] = useState<string | null>(null);

  // Service Desk States
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [isResolving, setIsResolving] = useState<string | null>(null);

  // Onboarding States
  const [newAgencyName, setNewAgencyName] = useState("");
  const [newAgencyEmail, setNewAgencyEmail] = useState("");
  const [isOnboarding, setIsOnboarding] = useState(false);

  // Logic to handle email link sign-in
  useEffect(() => {
    if (typeof window !== 'undefined' && isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) email = window.prompt('Confirm email:');
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            window.localStorage.removeItem('emailForSignIn');
            toast({ title: "Welcome back" });
          })
          .catch((e) => toast({ title: "Auth Error", description: e.message, variant: "destructive" }));
      }
    }
  }, [auth, toast]);

  // Load user data and agency context
  useEffect(() => {
    if (user && db) {
      const userRef = doc(db, "users", user.uid);
      getDoc(userRef).then(snap => {
        if (snap.exists()) {
          const data = snap.data();
          setPortalRole(data.role);
          setAssignedAgencyId(data.agencyId);
          if (data.agencyId) {
            getDoc(doc(db, "agencies", data.agencyId)).then(aSnap => {
                if (aSnap.exists()) {
                    const aData = aSnap.data();
                    setAgencyData(aData);
                    if (aData.brandColor) setCustomColor(aData.brandColor);
                }
            });
          }
        }
      });
    }
  }, [user, db]);

  // Policy Ledger Query
  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

  // Financial Stats Calculation (Dashboard Honesty)
  const financialSummary = useMemo(() => {
    if (!realPolicies) return { total: 0, paid: 0, pending: 0, commission: 0, netPremium: 0, gst: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued' || p.status === 'claim_filed' || p.status === 'refund_pending');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    const commission = issued.reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const paid = issued.filter((p: any) => p.payoutStatus === 'paid').reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const pending = commission - paid;
    const gst = Number((total * (0.18 / 1.18)).toFixed(2));
    const netPremium = Number((total - gst).toFixed(2));
    const claims = realPolicies.filter((p: any) => p.status === 'claim_filed').length;
    return { total, paid, pending, commission, netPremium, gst, volume: issued.length, claims };
  }, [realPolicies]);

  // Radar Events Logic
  const radarEvents = useMemo(() => {
    const today = startOfToday();
    const limitDate = addDays(today, 30);
    return allEvents
      .filter(e => {
        const d = new Date(e.date.split(' - ')[0]);
        return isAfter(d, today) && d <= limitDate;
      })
      .map(e => {
        const d = new Date(e.date.split(' - ')[0]);
        const dayOfWeek = getDay(d);
        const isBridge = dayOfWeek === 2 || dayOfWeek === 4; 
        return { ...e, isBridge, dayOfWeek };
      })
      .sort((a, b) => new Date(a.date.split(' - ')[0]).getTime() - new Date(b.date.split(' - ')[0]).getTime());
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingLink(true);
    try {
      await sendSignInLinkToEmail(auth, loginEmail, { url: window.location.href, handleCodeInApp: true });
      window.localStorage.setItem('emailForSignIn', loginEmail);
      setIsLinkSent(true);
      toast({ title: "Check your email" });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSendingLink(false);
    }
  };

  const handlePlanSearch = async () => {
    if (!user) return;
    setIsPlanning(true);
    try {
      const token = await user.getIdToken();
      const res = await queryFutureIntel(token, {
        countryCode: planSearch.country,
        date: planSearch.date,
        purpose: planSearch.purpose
      });
      setPlanResult(res);
      toast({ title: "Planning Index Updated" });
    } catch (err: any) {
      toast({ title: "Search Error", description: err.message, variant: "destructive" });
    } finally {
      setIsPlanning(false);
    }
  };

  const handleSaveColor = async () => {
      if (!user || !assignedAgencyId) return;
      setIsSavingColor(true);
      try {
          const token = await user.getIdToken();
          await updateAgencyBranding(token, assignedAgencyId, customColor);
          toast({ title: "Configuration Saved", description: "Your widget customizations are now live." });
      } catch (err: any) {
          toast({ title: "Error", description: err.message, variant: "destructive" });
      } finally {
          setIsSavingColor(false);
      }
  };

  const handleGetQuotes = async () => {
    if (!user) return;
    setIsFetchingQuotes(true);
    try {
      const token = await user.getIdToken();
      const res = await getQuotesAuthenticated(token, { 
        age: salesFormData.age, 
        duration: salesFormData.duration, 
        categoryId: salesFormData.categoryId 
      });
      if (res.success) {
        setAvailablePlans(res.data);
        if (res.data.length > 0) setSelectedPlan(res.data[0]);
        toast({ title: "Quotes Updated" });
      } else {
        toast({ title: "Quote Error", description: res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Quote Error", description: err.message, variant: "destructive" });
    } finally {
      setIsFetchingQuotes(false);
    }
  };

  const handleManualSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPlan) return;
    setIsIssuing(true);
    const idempotencyKey = `PS_${Math.random().toString(36).substring(7).toUpperCase()}`;
    const payload = { 
      ...salesFormData, 
      planId: selectedPlan.planId, 
      premium: selectedPlan.premium,
      insurerId: selectedPlan.insurerId 
    };

    try {
      const token = await user.getIdToken();
      const res: any = await issuePolicyAuthenticated(payload, token, idempotencyKey);
      if (res.success) {
        toast({ title: "Policy Issued Successfully", description: `Ref: ${res.policyNumber}` });
        setActiveTab('portfolio');
        setSelectedPlan(null);
        setAvailablePlans([]);
      } else {
        toast({ title: "Issuance Failed", description: res.msg || res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsIssuing(false);
    }
  };

  const handleSubmitService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmittingService(true);
    try {
      const token = await user.getIdToken();
      const res = await createSupportRequest(token, {
        policyNumber: servicePolicyId,
        type: serviceType,
        message: serviceMessage
      });
      if (res.success) {
        toast({ title: "Request Submitted", description: "Our team will review this shortly." });
        setServicePolicyId("");
        setServiceMessage("");
      } else {
        toast({ title: "Submission Failed", description: res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsSubmittingService(false);
    }
  };

  const handleCreateAgency = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsOnboarding(true);
    try {
      const token = await user.getIdToken();
      const res = await requestAgencyOnboarding(token, { name: newAgencyName, email: newAgencyEmail });
      if (res.success) {
        toast({ title: "Agency Registered", description: "Awaiting commission configuration." });
        setNewAgencyName("");
        setNewAgencyEmail("");
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsOnboarding(false);
    }
  };

  const handleResolveRequest = async (requestId: string, status: 'resolved' | 'rejected' | 'in_review' | 'action_required') => {
    if (!user) return;
    setIsResolving(requestId);
    try {
      const token = await user.getIdToken();
      const res = await updateSupportRequestStatus(token, requestId, status, `Processed by Principal Admin - Status: ${status.replace('_', ' ')}`);
      if (res.success) {
        toast({ title: `Request Status Updated: ${status}` });
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsResolving(null);
    }
  };

  const widgetQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "agencyWidgets"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);

  const { data: widgets } = useCollection(widgetQuery);

  const agencyQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "agencies"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);

  const { data: allAgencies } = useCollection(agencyQuery);

  const supportQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "support_requests");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: supportRequests } = useCollection(supportQuery);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-[#0F1428]"><Loader2 className="animate-spin text-[#E8A33D]" /></div>;

  if (!user) {
    return (
      <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
           <Card className="w-full max-w-md bg-[#171D3A] border-white/10 shadow-2xl rounded-[32px] overflow-hidden">
              <div className="p-10 space-y-8">
                 <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10"><Lock className="w-8 h-8 text-[#E8A33D]" /></div>
                    <h2 className="text-3xl font-serif font-bold">Partner Access</h2>
                    <p className="text-sm text-[#9AA1C0]">Secure login for Utsavs distribution partners.</p>
                 </div>
                 {linkSent ? (
                    <div className="text-center py-6 space-y-6">
                       <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                       <p className="text-sm text-[#9AA1C0]">A secure link has been sent to <b>{loginEmail}</b>.</p>
                       <Button variant="ghost" onClick={() => setIsLinkSent(false)} className="text-[10px] uppercase font-bold text-[#6E7495]">Try another</Button>
                    </div>
                 ) : (
                    <form onSubmit={handleLogin} className="space-y-6">
                       <div className="space-y-2 text-left">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Professional Email</Label>
                          <Input type="email" placeholder="name@agency.com" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} className="h-14 bg-[#0F1428] border-white/10" />
                       </div>
                       <Button type="submit" disabled={isSendingLink} className="w-full h-14 bg-[#E8A33D] text-black font-bold">
                          {isSendingLink ? <Loader2 className="animate-spin" /> : "Request Access"}
                       </Button>
                    </form>
                 )}
              </div>
           </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-6 max-w-7xl space-y-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#4FD1C5]">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]">{portalRole?.toUpperCase().replace('_', ' ')} Command Center</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase tracking-tighter">Network Alpha</h1>
              <p className="text-[#9AA1C0] font-medium">{user.email} {agencyData ? `· ${agencyData.name}` : ''}</p>
            </div>
            <Button variant="ghost" onClick={() => signOut(auth)} className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest"><LogOut className="mr-2 h-3.5 w-3.5" /> Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-12">
            <aside className="space-y-1">
               {[
                 { id: 'radar', label: 'Radar (Pulse)', icon: Activity },
                 { id: 'performance', label: 'Performance', icon: BarChart3 },
                 { id: 'portfolio', label: 'Portfolio', icon: FileText },
                 { id: 'sales', label: 'Sales Desk', icon: DollarSign },
                 { id: 'service', label: 'Service Desk', icon: LifeBuoy },
                 { id: 'agencies', label: 'Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Widget Customization', icon: Palette, hidden: portalRole === 'agency_staff' },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:bg-white/5")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-8 text-left">
              
              {activeTab === 'radar' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Operational Radar</h2>
                        <p className="text-[#9AA1C0]">Deterministic planning and automated change monitoring.</p>
                      </div>
                      <div className="flex gap-2">
                         <Badge variant="outline" className="text-[10px] uppercase border-white/10 text-[#6E7495] font-mono">92 JURISDICTIONS LIVE</Badge>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-8">
                         <Card className="bg-red-500/10 border-red-500/20 p-6 flex items-start gap-4">
                            <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                            <div className="space-y-2">
                               <p className="text-[10px] font-bold uppercase tracking-widest text-red-500">Date Drift Alert: Eid-ul-Adha</p>
                               <h3 className="text-xl font-bold">Inconclusive Moon Sighting: UAE</h3>
                               <p className="text-sm text-[#9AA1C0] leading-relaxed">Official notification delayed by 12 hours. Operational status for Jun 16 remains "Estimated". Impact: Bank settlement schedules unconfirmed.</p>
                               <div className="flex gap-4 pt-2">
                                  <Button size="sm" className="bg-red-500 text-white font-bold text-[9px] uppercase tracking-widest px-4 h-8">Verify & Publish</Button>
                                  <Button variant="ghost" size="sm" className="text-[#6E7495] font-bold text-[9px] uppercase tracking-widest h-8">Ignore</Button>
                               </div>
                            </div>
                         </Card>

                         <div className="grid md:grid-cols-2 gap-6">
                            {radarEvents.map((event, idx) => (
                              <Card key={idx} className="bg-[#171D3A] border-white/10 overflow-hidden group hover:border-[#E8A33D]/30 transition-all">
                                 <div className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                       <div className="flex gap-2">
                                          <Badge variant="outline" className="bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/20 text-[9px] uppercase font-bold tracking-widest">
                                             {event.type}
                                          </Badge>
                                          {event.isBridge && (
                                             <Badge className="bg-[#4FD1C5]/20 text-[#4FD1C5] text-[9px] font-bold uppercase tracking-widest">Bridge Opportunity</Badge>
                                          )}
                                       </div>
                                       <span className="text-[10px] font-mono text-[#6E7495]">{event.date}</span>
                                    </div>
                                    <div className="space-y-1">
                                       <h3 className="text-xl font-bold text-white">{event.name}</h3>
                                       <p className="text-xs text-[#9AA1C0] uppercase font-bold tracking-widest">{event.region}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                       <p className="text-xs text-[#9AA1C0] leading-relaxed italic">
                                          {event.isBridge ? "Opportunity: This mid-week holiday creates a high-potential travel bridge. Target marketing to segment-A clients." : "Standard Advisory: Expect local office closures and logistical modifications."}
                                       </p>
                                    </div>
                                 </div>
                              </Card>
                            ))}
                         </div>
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-6">
                         <div className="space-y-2">
                            <h3 className="text-xl font-bold flex items-center gap-2"><Search className="w-5 h-5 text-[#4FD1C5]" /> Future Planning</h3>
                            <p className="text-xs text-[#9AA1C0]">Search deterministic results for any future date.</p>
                         </div>
                         <div className="space-y-4">
                            <div className="space-y-1.5">
                               <Label className="text-[9px] uppercase font-bold text-[#6E7495]">Jurisdiction</Label>
                               <select className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-10 px-3 text-sm text-white outline-none" value={planSearch.country} onChange={e => setPlanSearch({...planSearch, country: e.target.value})}>
                                  {Object.entries(COUNTRY_LABELS).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
                               </select>
                            </div>
                            <div className="space-y-1.5">
                               <Label className="text-[9px] uppercase font-bold text-[#6E7495]">Target Date</Label>
                               <Input type="date" value={planSearch.date} onChange={e => setPlanSearch({...planSearch, date: e.target.value})} className="bg-[#0F1428] border-white/10" />
                            </div>
                            <Button onClick={handlePlanSearch} disabled={isPlanning} className="w-full bg-[#4FD1C5] text-[#0F1428] font-bold h-11 rounded-xl">
                               {isPlanning ? <Loader2 className="animate-spin" /> : "Query Index"}
                            </Button>
                         </div>

                         {planResult && (
                            <div className="pt-6 border-t border-white/5 space-y-4 animate-in fade-in slide-in-from-top-2">
                               <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Deterministic Result</p>
                               {planResult.records.length > 0 ? (
                                 <div className="p-4 bg-[#E8A33D]/5 border border-[#E8A33D]/20 rounded-xl space-y-2 text-left">
                                    <p className="font-bold text-white text-sm">{planResult.records[0].name}</p>
                                    <p className="text-xs text-[#9AA1C0] leading-relaxed">"{planResult.records[0].consequences.implication}"</p>
                                    <div className="pt-2 flex items-center justify-between border-t border-white/5">
                                      <span className="text-[8px] font-mono text-[#6E7495] uppercase">Source: {planResult.records[0].evidence.source_name || 'Authoritative'}</span>
                                      <ShieldCheck className="w-3 h-3 text-[#4FD1C5]/50" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 pt-2">
                                       <Button variant="ghost" className="h-8 text-[9px] font-bold uppercase tracking-widest text-[#E8A33D] hover:bg-white/5">Share Client Summary</Button>
                                       <Button variant="ghost" className="h-8 text-[9px] font-bold uppercase tracking-widest text-[#6E7495] hover:bg-white/5">Share Planning Note</Button>
                                    </div>
                                 </div>
                               ) : (
                                 <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                    <p className="text-xs text-[#9AA1C0] italic">Standard operational day. No high-impact events found.</p>
                                 </div>
                               )}
                            </div>
                         )}
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'performance' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Network Performance</h2>
                      <p className="text-[#9AA1C0]">Growth metrics and conversion health across the distribution engine.</p>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <TrendingUp className="w-5 h-5 text-[#4FD1C5]" />
                            <Badge className="bg-green-500/20 text-green-500 text-[10px] font-bold">+14.2%</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">₹{financialSummary.total.toLocaleString()}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Rolling 30-Day Gross</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <Users className="w-5 h-5 text-[#E8A33D]" />
                            <Badge variant="outline" className="text-[10px] border-white/10 text-[#6E7495]">STABLE</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.volume}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Policies issued</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <History className="w-5 h-5 text-purple-400" />
                            <Badge variant="outline" className="text-[10px] border-white/10 text-red-400">RISK FLAG</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.claims}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Claim requests</p>
                         </div>
                      </Card>
                   </div>

                   <div className="grid lg:grid-cols-2 gap-8">
                      <Card className="bg-[#171D3A] border-white/10 p-10 rounded-[32px] space-y-8">
                         <h3 className="text-xl font-bold font-serif">Distribution Mix</h3>
                         <div className="flex items-center gap-12">
                            <div className="w-32 h-32 rounded-full border-8 border-[#E8A33D] border-r-[#4FD1C5] border-b-white/10 relative">
                               <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">68%</div>
                            </div>
                            <ul className="space-y-4 flex-1">
                               {[
                                 { label: 'Widget (Embed)', val: '68%', color: 'bg-[#E8A33D]' },
                                 { label: 'Sales Desk (Manual)', val: '24%', color: 'bg-[#4FD1C5]' },
                                 { label: 'API / Direct', val: '8%', color: 'bg-white/10' }
                               ].map(item => (
                                 <li key={item.label} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                       <div className={cn("w-2 h-2 rounded-full", item.color)} />
                                       <span className="text-[#9AA1C0]">{item.label}</span>
                                    </div>
                                    <span className="font-bold">{item.val}</span>
                                 </li>
                               ))}
                            </ul>
                         </div>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Revenue Portfolio</h2>
                        <p className="text-[#9AA1C0]">Financial settlement and policy lifecycle management.</p>
                      </div>
                      <Button variant="outline" className="border-white/10 hover:bg-white/5 font-bold uppercase text-[10px] tracking-widest h-10 px-6 rounded-xl">
                         <FileSpreadsheet className="mr-2 h-3.5 w-3.5" /> Generate Statement
                      </Button>
                   </div>

                   <div className="grid md:grid-cols-4 gap-4">
                      <Card className="bg-[#1E2650] border-white/5 p-6 space-y-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Gross Premium</p>
                        <p className="text-xl font-bold">₹{financialSummary.total.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#1E2650] border-white/5 p-6 space-y-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Net (Pre-GST)</p>
                        <p className="text-xl font-bold">₹{financialSummary.netPremium.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#1E2650] border-white/5 p-6 space-y-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Accrued Comm</p>
                        <p className="text-xl font-bold text-[#E8A33D]">₹{financialSummary.commission.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#1E2650] border-white/5 p-6 space-y-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Unsettled</p>
                        <p className="text-xl font-bold text-[#4FD1C5]">₹{financialSummary.pending.toLocaleString()}</p>
                      </Card>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl text-white">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                            <tr>
                              <th className="px-8 py-5">Traveler / Reference</th>
                              <th className="px-8 py-5">Status</th>
                              <th className="px-8 py-5">Premium Breakdown</th>
                              <th className="px-8 py-5">Settlement Status</th>
                              <th className="px-8 py-5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {realPolicies?.map((p: any) => (
                                 <React.Fragment key={p.id}>
                                   <tr className="hover:bg-white/[0.02] transition-colors">
                                      <td className="px-8 py-6">
                                        <p className="font-bold text-white">{p.travelerName}</p>
                                        <p className="font-mono text-[10px] text-[#6E7495] uppercase">{p.policyNumber || 'PENDING_ISSUE'}</p>
                                      </td>
                                      <td className="px-8 py-6">
                                        <Badge variant="outline" className={cn(
                                          "text-[9px] uppercase",
                                          p.status === 'issued' ? "bg-green-500/10 text-green-500 border-green-500/20" : 
                                          p.status === 'refunded' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                                        )}>{String(p.status ?? 'unknown').replace('_', ' ')}</Badge>
                                      </td>
                                      <td className="px-8 py-6">
                                         <div className="space-y-0.5">
                                            <p className="font-bold">₹{(p.premiumAmount ?? 0).toLocaleString()}</p>
                                            <p className="text-[10px] text-[#6E7495]">Comm: ₹{(p.commissionAmount ?? 0).toLocaleString()} ({ p.commissionRateAtSale ? (p.commissionRateAtSale * 100).toFixed(1) + '%' : '—'})</p>
                                         </div>
                                      </td>
                                      <td className="px-8 py-6">
                                        {p.payoutStatus === 'paid' ? (
                                          <div className="flex items-center gap-2 text-[#4FD1C5]">
                                             <CheckCircle2 className="w-3.5 h-3.5" />
                                             <span className="text-[10px] font-bold uppercase">Settled ({p.payoutId})</span>
                                          </div>
                                        ) : (
                                          <div className="flex items-center gap-2 text-yellow-500">
                                             <Clock className="w-3.5 h-3.5" />
                                             <span className="text-[10px] font-bold uppercase">In Pipeline</span>
                                          </div>
                                        )}
                                      </td>
                                      <td className="px-8 py-6">
                                         <button onClick={() => setExpandedPolicyId(expandedPolicyId === p.id ? null : p.id)} className="text-[#6E7495] font-bold text-[9px] uppercase tracking-widest hover:text-white transition-colors">
                                            {expandedPolicyId === p.id ? "Hide Trail" : "Audit Trail"}
                                         </button>
                                      </td>
                                   </tr>
                                   {expandedPolicyId === p.id && (
                                     <tr className="bg-[#0F1428]">
                                        <td colSpan={5} className="px-8 py-8 animate-in fade-in slide-in-from-top-2">
                                           <div className="grid md:grid-cols-3 gap-8">
                                              <div className="space-y-4">
                                                 <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Issuance Payload</p>
                                                 <div className="bg-black/40 p-4 rounded-xl font-mono text-[10px] text-[#4FD1C5] whitespace-pre-wrap max-h-40 overflow-y-auto">
                                                    {JSON.stringify(p.attribution, null, 2)}
                                                 </div>
                                              </div>
                                              <div className="space-y-4">
                                                 <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Metadata</p>
                                                 <ul className="space-y-2 text-xs">
                                                    <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#9AA1C0]">Internal Reference</span> <span className="font-mono">{p.txRef || p.id}</span></li>
                                                    <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#9AA1C0]">Provider ID</span> <span>{p.providerId || 'asego'}</span></li>
                                                    <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#9AA1C0]">Environment</span> <span className="text-yellow-500">{p.environment?.toUpperCase()}</span></li>
                                                 </ul>
                                              </div>
                                              <div className="space-y-4">
                                                 <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Audit Action</p>
                                                 <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" disabled className="h-9 text-[9px] uppercase font-bold border-white/10 opacity-50">Download Case File</Button>
                                                 </div>
                                              </div>
                                           </div>
                                        </td>
                                     </tr>
                                   )}
                                 </React.Fragment>
                               ))}
                          </tbody>
                        </table>
                      </div>
                   </Card>

                   {portalRole === 'admin' && (
                     <Card className="bg-[#1E2650] border-dashed border-white/10 p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2 text-left">
                           <h3 className="text-xl font-bold text-white">Settle Outstanding Commissions</h3>
                           <p className="text-sm text-[#9AA1C0]">Mark accruals as settled after bank transfer confirmation. Affects agency ledger visibility.</p>
                        </div>
                        <div className="flex gap-4">
                           <Input placeholder="UTR / Reference Number" className="h-12 w-64 bg-[#0F1428] border-white/10" />
                           <Button className="bg-[#E8A33D] text-black font-bold h-12 px-8 rounded-xl">Execute Settlement</Button>
                        </div>
                     </Card>
                   )}
                </div>
              )}

              {activeTab === 'sales' && (
                <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Sales Desk</h2>
                        <p className="text-[#9AA1C0]">Issue professional-grade protection for clients over the phone.</p>
                      </div>
                      <div className="flex bg-[#0F1428] p-1 rounded-xl">
                         {(['individual', 'institutional'] as const).map(m => (
                           <button 
                             key={m} 
                             onClick={() => setSalesMode(m)}
                             className={cn("px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all", salesMode === m ? "bg-[#4FD1C5] text-[#0F1428]" : "text-[#6E7495] hover:text-white")}
                           >
                             {m === 'institutional' ? 'Institutional / Bulk' : 'Individual'}
                           </button>
                         ))}
                      </div>
                   </div>

                   {salesMode === 'individual' ? (
                     <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="grid md:grid-cols-[1fr_320px]">
                           <form onSubmit={handleManualSale} className="p-8 md:p-10 space-y-8">
                              <div className="grid md:grid-cols-2 gap-6">
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Traveler Name</Label>
                                    <Input placeholder="John Doe" value={salesFormData.name} onChange={e => setSalesFormData({...salesFormData, name: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Email Address</Label>
                                    <Input type="email" placeholder="john@example.com" value={salesFormData.email} onChange={e => setSalesFormData({...salesFormData, email: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Mobile Number</Label>
                                    <Input placeholder="9876543210" value={salesFormData.mobileNo} onChange={e => setSalesFormData({...salesFormData, mobileNo: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Passport Number</Label>
                                    <Input placeholder="Z1234567" value={salesFormData.passport} onChange={e => setSalesFormData({...salesFormData, passport: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Date of Birth</Label>
                                    <Input type="date" value={salesFormData.dob} onChange={e => setSalesFormData({...salesFormData, dob: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Departure Date</Label>
                                    <Input type="date" value={salesFormData.startDate} onChange={e => setSalesFormData({...salesFormData, startDate: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Duration (Days)</Label>
                                    <Input type="number" value={salesFormData.duration} onChange={e => setSalesFormData({...salesFormData, duration: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Pincode</Label>
                                    <Input placeholder="400001" value={salesFormData.pincode} onChange={e => setSalesFormData({...salesFormData, pincode: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="md:col-span-2 space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Residential Address</Label>
                                    <Input placeholder="Building, Street, Area" value={salesFormData.address} onChange={e => setSalesFormData({...salesFormData, address: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Nominee Name</Label>
                                    <Input placeholder="Jane Doe" value={salesFormData.nomineeName} onChange={e => setSalesFormData({...salesFormData, nomineeName: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Nominee Relation</Label>
                                    <select className="w-full bg-[#0F1428] border border-white/10 rounded-md h-10 px-3 text-sm outline-none" value={salesFormData.nomineeRelation} onChange={e => setSalesFormData({...salesFormData, nomineeRelation: e.target.value})}>
                                       <option>Spouse</option>
                                       <option>Parent</option>
                                       <option>Sibling</option>
                                       <option>Child</option>
                                    </select>
                                 </div>
                              </div>

                              <div className="pt-6 border-t border-white/5 space-y-6">
                                 <Button 
                                   type="button" 
                                   onClick={handleGetQuotes} 
                                   disabled={isFetchingQuotes || !salesFormData.startDate || !salesFormData.duration || !salesFormData.age}
                                   className="w-full h-12 bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/30 font-bold text-xs uppercase tracking-widest"
                                 >
                                    {isFetchingQuotes ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : <Search className="w-4 h-4 mr-2" />}
                                    Calculate Premium
                                 </Button>

                                 {availablePlans.length > 0 && (
                                   <div className="space-y-4 text-left">
                                      <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Select Plan</Label>
                                      <div className="grid gap-3">
                                         {availablePlans.map(plan => (
                                           <button 
                                             key={plan.planId} 
                                             type="button"
                                             onClick={() => setSelectedPlan(plan)}
                                             className={cn(
                                               "flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                                               selectedPlan?.planId === plan.planId ? "bg-[#E8A33D]/10 border-[#E8A33D] ring-1 ring-[#E8A33D]" : "bg-white/5 border-white/10 hover:border-white/20"
                                             )}
                                           >
                                              <div className="space-y-0.5">
                                                 <p className="font-bold text-sm text-white">{plan.name}</p>
                                                 <p className="text-[10px] text-[#6E7495] uppercase">{plan.insurer}</p>
                                              </div>
                                              <div className="text-right">
                                                 <p className="font-bold text-lg">₹{plan.premium.toLocaleString()}</p>
                                              </div>
                                           </button>
                                         ))}
                                      </div>

                                      <Button type="submit" disabled={isIssuing || !selectedPlan} className="w-full h-14 bg-[#E8A33D] text-black font-bold text-lg rounded-2xl shadow-xl active:scale-[0.98] transition-all">
                                        {isIssuing ? <Loader2 className="animate-spin" /> : "Authorize & Issue Policy"}
                                      </Button>
                                   </div>
                                 )}
                              </div>
                           </form>

                           <div className="bg-[#1E2650] p-8 space-y-8 border-l border-white/5 flex flex-col">
                              <div className="space-y-4">
                                 <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">QUOTATION CONTEXT</p>
                                 <div className="space-y-1">
                                    <p className="text-xs text-[#9AA1C0]">Selected Category</p>
                                    <p className="text-sm font-bold">Standard Individual</p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </Card>
                   ) : (
                     <Card className="bg-[#171D3A] border-white/10 rounded-3xl p-10 space-y-10">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                           <div className="space-y-6 text-left">
                              <div className="space-y-2">
                                 <h3 className="text-2xl font-bold font-serif">Institutional Desk</h3>
                                 <p className="text-sm text-[#9AA1C0]">Secure manifest handling for high-value group cohorts.</p>
                              </div>
                              <ul className="space-y-4">
                                 {[
                                   { label: "Sports Tours", icon: Trophy, desc: "Tournament-wide coverage for teams and staff." },
                                   { label: "Educational Cohorts", icon: Users, desc: "F1/J1 visa-compliant plans for student groups." },
                                   { label: "MICE & Events", icon: Layers, desc: "Bulk protection for corporate meetings and events." }
                                 ].map(item => (
                                   <li key={item.label} className="flex items-start gap-4">
                                      <div className="p-2 bg-white/5 rounded-lg mt-1"><item.icon className="w-4 h-4 text-[#E8A33D]" /></div>
                                      <div>
                                         <p className="text-sm font-bold text-white">{item.label}</p>
                                         <p className="text-xs text-[#6E7495]">{item.desc}</p>
                                      </div>
                                   </li>
                                 ))}
                              </ul>
                           </div>
                           <div className="p-10 border-2 border-dashed border-white/10 rounded-[32px] bg-white/[0.02] text-center space-y-6">
                              <FileBox className="w-12 h-12 text-[#6E7495] mx-auto opacity-40" />
                              <div className="space-y-2">
                                 <p className="font-bold text-white">Upload Group Manifest</p>
                                 <p className="text-xs text-[#9AA1C0]">Supported formats: .CSV, .XLSX (Max 100 travelers)</p>
                              </div>
                              <Button className="bg-white text-black font-bold h-11 px-8 rounded-xl">Select File</Button>
                           </div>
                        </div>
                     </Card>
                   )}
                </div>
              )}

              {activeTab === 'service' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Service Desk</h2>
                        <p className="text-[#9AA1C0]">Manage lifecycle events, claims, and policy modifications.</p>
                      </div>
                      <div className="flex gap-2">
                         <Badge className="bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/20 uppercase font-bold text-[9px]">SLA: 48h Response</Badge>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_380px] gap-10">
                      <div className="space-y-6">
                         {supportRequests?.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 hover:border-white/20 transition-all text-left">
                              <div className="flex items-center justify-between">
                                 <div className="flex gap-3">
                                    <Badge className="bg-white/10 text-white font-bold text-[9px] uppercase">{req.type}</Badge>
                                    <Badge className={cn(
                                       "text-[9px] font-bold uppercase",
                                       req.status === 'open' ? "bg-yellow-500/10 text-yellow-500" : "bg-[#4FD1C5]/10 text-[#4FD1C5]"
                                    )}>{req.status?.replace('_', ' ') || 'UNKNOWN'}</Badge>
                                 </div>
                                 <span className="text-[10px] font-mono text-[#6E7495]">Ref: {req.policyNumber}</span>
                              </div>
                              <div className="space-y-3">
                                 <h4 className="text-xl font-bold text-white">{req.subject}</h4>
                                 <p className="text-sm text-[#9AA1C0] leading-relaxed">"{req.message}"</p>
                              </div>
                              {portalRole === 'admin' && (
                                <div className="pt-6 border-t border-white/5 flex gap-3">
                                   <Button 
                                     onClick={() => handleResolveRequest(req.id, 'resolved')}
                                     disabled={isResolving === req.id}
                                     className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] uppercase tracking-widest h-10 px-6 rounded-xl"
                                   >
                                      {isResolving === req.id ? <Loader2 className="animate-spin" /> : "Approve & Settle"}
                                   </Button>
                                   <Button variant="ghost" disabled className="text-white/40 font-bold text-[10px] uppercase tracking-widest opacity-50">Download Case File</Button>
                                </div>
                              )}
                           </Card>
                         ))}
                         {(!supportRequests || supportRequests.length === 0) && (
                            <div className="p-20 border-2 border-dashed border-white/10 rounded-[32px] text-center space-y-4">
                               <HelpCircle className="w-12 h-12 text-[#6E7495] mx-auto opacity-20" />
                               <p className="text-sm text-[#6E7495] italic">No active support requests found.</p>
                            </div>
                         )}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-8">
                         <div className="space-y-2 text-left">
                           <h3 className="text-xl font-bold font-serif">New Request</h3>
                           <p className="text-xs text-[#9AA1C0]">Initiate a service event for a specific policy.</p>
                         </div>
                         <form onSubmit={handleSubmitService} className="space-y-6 text-left">
                            <div className="space-y-1.5">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label>
                               <Input placeholder="UTS-12345-6789" value={servicePolicyId} onChange={e => setServicePolicyId(e.target.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <div className="space-y-1.5">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Request Type</Label>
                               <select className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-10 px-3 text-sm text-white outline-none" value={serviceType} onChange={e => setServiceType(e.target.value as any)}>
                                  <option value="refund">Refund Request</option>
                                  <option value="claim">Claim Initiation</option>
                                  <option value="amendment">Data Amendment</option>
                               </select>
                            </div>
                            <div className="space-y-1.5">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Details / Explanation</Label>
                               <textarea className="w-full bg-[#0F1428] border border-white/10 rounded-xl p-4 text-sm text-white h-32 outline-none" placeholder="Reason for request..." value={serviceMessage} onChange={e => setServiceMessage(e.target.value)} required />
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3">
                               <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Upload Proof (PDF / JPG)</p>
                               <Button variant="ghost" type="button" className="w-full border-dashed border border-white/10 text-[10px] uppercase font-bold">Select File</Button>
                            </div>
                            <Button type="submit" disabled={isSubmittingService} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl">
                               {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Service Request"}
                            </Button>
                         </form>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
                      <div className="space-y-2">
                         <h2 className="text-3xl font-serif font-bold">Partner Network</h2>
                         <p className="text-[#9AA1C0]">Onboard and manage travel agency distribution partners.</p>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-4">
                         {allAgencies?.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-6 flex flex-col md:flex-row justify-between gap-6 group text-left">
                              <div className="space-y-3">
                                 <div className="flex items-center gap-3">
                                    <h4 className="text-xl font-bold text-white">{agency.name}</h4>
                                    <Badge className={cn(
                                      "text-[9px] uppercase font-bold",
                                      agency.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                                    )}>{agency.status?.replace('_', ' ') || 'UNKNOWN'}</Badge>
                                 </div>
                                 <div className="flex gap-6 text-xs text-[#9AA1C0]">
                                    <span className="flex items-center gap-1.5"><Handshake className="w-3.5 h-3.5" /> Comm: {agency.commissionRate ? (agency.commissionRate * 100).toFixed(1) : 0}%</span>
                                    <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> Settled: ₹{(agency.totalCommissionPaid ?? 0).toLocaleString()}</span>
                                 </div>
                                 <div className="flex flex-wrap gap-2 pt-1">
                                    {(agency.allowedDomains || []).map((d: string) => <Badge key={d} variant="outline" className="text-[8px] border-white/10 text-[#6E7495]">{d}</Badge>)}
                                 </div>
                              </div>
                              <div className="flex items-end gap-2">
                                 {agency.status === 'pending_review' ? (
                                   <Button size="sm" onClick={() => approveAgency(user.uid, agency.id, 0.12)} className="bg-white text-black font-bold h-9 text-[9px] uppercase tracking-widest px-4">Approve (12%)</Button>
                                 ) : (
                                   <Button variant="ghost" size="sm" onClick={() => createAgencyWidget(user.uid, agency.id)} className="text-[#4FD1C5] font-bold text-[9px] uppercase tracking-widest">Setup Widget</Button>
                                 )}
                                 <Button variant="ghost" size="sm" onClick={() => suspendAgency(user.uid, agency.id)} className="text-[#6E7495] font-bold text-[9px] uppercase tracking-widest">Suspend</Button>
                              </div>
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 text-left">
                         <h3 className="text-xl font-bold mb-6">Onboard New Partner</h3>
                         <form onSubmit={handleCreateAgency} className="space-y-6">
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Agency Name</Label>
                               <Input placeholder="X-Stream Travel" value={newAgencyName} onChange={e => setNewAgencyName(e.target.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Lead Email</Label>
                               <Input type="email" placeholder="admin@partner.com" value={newAgencyEmail} onChange={e => setNewAgencyEmail(e.target.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <Button type="submit" disabled={isOnboarding} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl shadow-lg">
                               {isOnboarding ? <Loader2 className="animate-spin" /> : "Initiate Onboarding"}
                            </Button>
                         </form>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'widgets' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Widget Customization</h2>
                        <p className="text-[#9AA1C0]">Manage security keys and white-label your embedded experiences.</p>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-2 gap-8 text-left">
                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-8">
                         <div className="flex items-center gap-3 text-[#E8A33D]">
                            <Palette className="w-6 h-6" />
                            <h4 className="font-bold text-xl font-serif">Brand Configuration</h4>
                         </div>
                         <div className="space-y-6">
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Primary Brand Color (Hex)</Label>
                               <div className="flex gap-4">
                                  <Input type="color" value={customColor} onChange={e => setCustomColor(e.target.value)} className="w-12 h-12 p-1 bg-[#0F1428] border-white/10" />
                                  <Input value={customColor} onChange={e => setCustomColor(e.target.value)} className="flex-1 bg-[#0F1428] border-white/10 font-mono" />
                               </div>
                            </div>
                            <Button onClick={handleSaveColor} disabled={isSavingColor} className="w-full bg-[#4FD1C5] text-[#0F1428] font-bold h-11 rounded-xl">
                               {isSavingColor ? <Loader2 className="animate-spin" /> : "Authorize & Save Configuration"}
                            </Button>
                         </div>
                      </Card>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-8">
                         <div className="flex items-center gap-3 text-[#4FD1C5]">
                            <Code className="w-6 h-6" />
                            <h4 className="font-bold text-xl font-serif">Credential Management</h4>
                         </div>
                         <div className="space-y-6">
                            <div className="space-y-3">
                               <p className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Operational Quota</p>
                               <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                  <div className="h-full w-[84%] bg-[#4FD1C5]" />
                               </div>
                               <div className="flex justify-between text-[9px] font-mono text-[#6E7495]">
                                  <span>8.4k / 10k Monthly Loads</span>
                                  <span>Stable</span>
                               </div>
                            </div>
                         </div>
                      </Card>
                   </div>

                   <div className="space-y-6 text-left">
                      <div className="flex items-center justify-between">
                         <h3 className="text-xl font-bold font-serif">Active Widgets</h3>
                         <Button size="sm" onClick={() => createAgencyWidget(user.uid, assignedAgencyId!)} className="bg-white text-black font-bold h-9 text-[10px] uppercase tracking-widest px-4"><Plus className="w-3 h-3 mr-2" /> Generate New Key</Button>
                      </div>
                      <div className="space-y-4">
                         {widgets?.map((w: any) => (
                           <Card key={w.id} className="bg-white/5 border-white/10 p-6 flex flex-col md:flex-row justify-between gap-6">
                              <div className="space-y-2">
                                 <div className="flex items-center gap-3">
                                    <code className="text-xs font-mono text-[#4FD1C5]">{w.keyPrefix}****************</code>
                                    <Badge variant="outline" className={cn("text-[8px] uppercase font-bold", w.status === 'active' ? "text-green-500 border-green-500/20" : "text-red-500 border-red-500/20")}>{w.status}</Badge>
                                 </div>
                                 <p className="text-[10px] text-[#6E7495] uppercase">Created: {w.createdAt?.toDate?.().toLocaleDateString()}</p>
                              </div>
                              <div className="flex items-end gap-2">
                                 <Button variant="ghost" size="sm" onClick={() => rotateAgencyWidget(user.uid, w.id)} className="text-[#E8A33D] font-bold text-[9px] uppercase tracking-widest h-8"><RefreshCw className="w-3 h-3 mr-2" /> Rotate</Button>
                                 <Button variant="ghost" size="sm" onClick={() => revokeAgencyWidget(user.uid, w.id)} className="text-red-500 font-bold text-[9px] uppercase tracking-widest h-8"><Ban className="w-3 h-3 mr-2" /> Revoke</Button>
                                 <Button variant="outline" size="sm" className="h-8 text-[9px] uppercase font-bold border-white/10 px-4" onClick={() => {
                                   const snippet = `<div id="utsavs-date-widget"></div>\n<script src="https://utsavs.com/api/v1/loader" data-key="${w.id}" data-country="IN" data-theme="dark" data-color="${customColor}"></script>`;
                                   navigator.clipboard.writeText(snippet);
                                   toast({ title: "Embed snippet copied" });
                                 }}><Copy className="w-3 h-3 mr-2" /> Copy Snippet</Button>
                              </div>
                           </Card>
                         ))}
                      </div>
                   </div>

                   {generatedKey && (
                      <Card className="bg-green-500/5 border border-green-500/20 p-8 rounded-3xl space-y-4 animate-in fade-in slide-in-from-top-4 text-left">
                         <div className="flex items-center gap-3 text-green-500">
                            <ShieldCheck className="w-6 h-6" />
                            <p className="font-bold">New Security Key Generated</p>
                         </div>
                         <p className="text-sm text-[#9AA1C0]">This key is strictly confidential. Copy it now; it will not be displayed again.</p>
                         <div className="flex gap-4">
                            <code className="flex-1 bg-black/40 p-4 rounded-xl text-green-400 font-mono text-sm break-all">
                               {generatedKey}
                            </code>
                            <Button size="icon" className="h-12 w-12 shrink-0 bg-green-500 text-black" onClick={() => { navigator.clipboard.writeText(generatedKey!); toast({ title: "Copied to clipboard" }); }}>
                               <Copy className="w-5 h-5" />
                            </Button>
                         </div>
                      </Card>
                   )}

                   <div className="space-y-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495] block text-center">Interactive Live Preview</span>
                      <div className="flex items-center justify-center p-8 bg-[#0F1428] rounded-3xl border border-white/5">
                         <DateIntelWidget 
                             countryCode="IN" 
                             className="w-full max-w-sm" 
                             style={{ '--primary': customColor } as any}
                         />
                      </div>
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
