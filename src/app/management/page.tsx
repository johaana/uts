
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
  Clock,
  History,
  BarChart3,
  TrendingUp,
  Palette,
  Ban,
  Settings2,
  Trash2,
  Download,
  AlertCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { getFirestore, useCollection, useUser, getAuth } from "@/firebase";
import { collection, doc, getDoc, query, where, orderBy, limit } from "firebase/firestore";
import { isSignInWithEmailLink, signInWithEmailLink, sendSignInLinkToEmail, signOut } from "firebase/auth";
import { 
  requestAgencyOnboarding, 
  revokeAgencyWidget, 
  rotateAgencyWidget, 
  approveAgency,
  suspendAgency,
  queryFutureIntel,
  updateAgencyBranding,
  createSupportRequest,
  updateSupportRequestStatus,
  updateAgencyDomains,
  updateAgencyCommission
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { getSource } from "@/lib/operational/source";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter, getDay } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies';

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
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  // Radar States
  const [isPlanning, setIsPlanning] = useState(false);
  const [planSearch, setPlanSearch] = useState({ country: 'IN', date: format(addDays(startOfToday(), 365), "yyyy-MM-dd"), purpose: 'travel' as any });
  const [planResult, setPlanResult] = useState<any>(null);
  const [radarEvents, setRadarEvents] = useState<any[]>([]);

  // Customization State
  const [customColor, setCustomColor] = useState("#E8A33D");
  const [isSavingColor, setIsSavingColor] = useState(false);

  // Manual Sales States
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

  // Network Domain Editing
  const [editingDomainsId, setEditingDomainsId] = useState<string | null>(null);
  const [newDomain, setNewDomain] = useState("");
  const [isUpdatingDomains, setIsUpdatingDomains] = useState(false);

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

  const resolvePermissions = async () => {
    if (!user || !db) return;
    setIsSyncing(true);
    try {
      const result = await user.getIdTokenResult(true);
      const role = result.claims.role as any;
      const aId = result.claims.agencyId as any;
      
      if (role) setPortalRole(role);
      if (aId) setAssignedAgencyId(aId);

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const data = snap.data();
        setPortalRole(data.role);
        setAssignedAgencyId(data.agencyId);
        if (data.agencyId) {
          const aSnap = await getDoc(doc(db, "agencies", data.agencyId));
          if (aSnap.exists()) {
              const aData = aSnap.data();
              setAgencyData(aData);
              if (aData.brandColor) setCustomColor(aData.brandColor);
          }
        }
      }
      toast({ title: "Permissions Synchronized" });
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (user && db) {
      resolvePermissions();
    }
  }, [user, db]);

  useEffect(() => {
    const fetchRadar = async () => {
      const source = getSource();
      const records = await source.getRecords();
      const today = startOfToday();
      const limitDate = addDays(today, 30);
      
      const filtered = records
        .filter(r => {
          const d = new Date(r.date + 'T00:00:00');
          return isAfter(d, today) && d <= limitDate;
        })
        .map(r => ({
          ...r,
          isBridge: [2, 4].includes(getDay(new Date(r.date + 'T00:00:00')))
        }))
        .sort((a, b) => a.date.localeCompare(b.date));
      setRadarEvents(filtered);
    };
    fetchRadar();
  }, []);

  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

  const financialSummary = useMemo(() => {
    if (!realPolicies) return { total: 0, paid: 0, pending: 0, commission: 0, netPremium: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    const commission = issued.reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const paid = issued.filter((p: any) => p.payoutStatus === 'paid').reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const pending = commission - paid;
    return { total, paid, pending, commission, netPremium: total * 0.82, volume: issued.length, claims: realPolicies.filter((p: any) => p.status === 'claim_filed').length };
  }, [realPolicies]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingLink(true);
    try {
      await sendSignInLinkToEmail(auth, loginEmail, { url: window.location.href, handleCodeInApp: true });
      window.localStorage.setItem('emailForSignIn', loginEmail);
      setIsLinkSent(true);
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
      toast({ title: "Configuration Saved" });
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
      } else {
        toast({ title: "Quote Error", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsFetchingQuotes(false);
    }
  };

  const handleManualSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPlan) return;
    setIsIssuing(true);
    const idempotencyKey = `PS_${Math.random().toString(36).substring(7).toUpperCase()}`;
    const payload = { ...salesFormData, planId: selectedPlan.planId, premium: selectedPlan.premium, insurerId: selectedPlan.insurerId };

    try {
      const token = await user.getIdToken();
      const res: any = await issuePolicyAuthenticated(payload, token, idempotencyKey);
      if (res.success) {
        toast({ title: "Policy Issued", description: `Ref: ${res.policyNumber}` });
        setActiveTab('portfolio');
      } else {
        toast({ title: "Issuance Failed", description: res.error, variant: "destructive" });
      }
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
        toast({ title: "Request Submitted" });
        setServicePolicyId("");
        setServiceMessage("");
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsSubmittingService(false);
    }
  };

  const handleResolveRequest = async (requestId: string, status: any) => {
    if (!user) return;
    setIsResolving(requestId);
    try {
      const token = await user.getIdToken();
      await updateSupportRequestStatus(token, requestId, status, "Request approved and processed via admin portal.");
      toast({ title: "Status Updated" });
    } finally {
      setIsResolving(null);
    }
  };

  const handleCreateAgency = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsOnboarding(true);
    try {
      const token = await user.getIdToken();
      await requestAgencyOnboarding(token, { name: newAgencyName, email: newAgencyEmail });
      toast({ title: "Partner Onboarded" });
      setNewAgencyName("");
      setNewAgencyEmail("");
    } finally {
      setIsOnboarding(false);
    }
  };

  const handleAddDomain = async (agency: any) => {
    if (!user || !newDomain) return;
    setIsUpdatingDomains(true);
    try {
      const token = await user.getIdToken();
      const current = agency.allowedDomains || [];
      await updateAgencyDomains(token, agency.id, [...current, newDomain]);
      setNewDomain("");
      toast({ title: "Domain Whitelist Updated" });
    } finally {
      setIsUpdatingDomains(false);
    }
  };

  const handleRemoveDomain = async (agency: any, domain: string) => {
    if (!user) return;
    setIsUpdatingDomains(true);
    try {
      const token = await user.getIdToken();
      const current = agency.allowedDomains || [];
      await updateAgencyDomains(token, agency.id, current.filter((d: string) => d !== domain));
      toast({ title: "Domain Removed" });
    } finally {
      setIsUpdatingDomains(false);
    }
  };

  const handleUpdateCommission = async (agencyId: string, rate: number) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      await updateAgencyCommission(token, agencyId, rate);
      toast({ title: "Commission Rate Updated" });
    } catch (e) {
      toast({ title: "Error", description: "Invalid rate. Must be between 0 and 1.", variant: "destructive" });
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
                       <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                       <p className="text-sm text-[#9AA1C0]">A secure link has been sent to <b>{loginEmail}</b>.</p>
                    </div>
                 ) : (
                    <form onSubmit={handleLogin} className="space-y-6">
                       <div className="space-y-2 text-left">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Professional Email</Label>
                          <Input type="email" placeholder="name@agency.com" required value={loginEmail} onChange={e => setLoginEmail(e.currentTarget.value)} className="h-14 bg-[#0F1428] border-white/10" />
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
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#4FD1C5]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">{portalRole?.toUpperCase()} Command Center</span>
                <button onClick={resolvePermissions} disabled={isSyncing} className="ml-2 p-1 hover:bg-white/5 rounded-full transition-all">
                  <RefreshCw className={cn("w-3 h-3 text-[#6E7495]", isSyncing && "animate-spin")} />
                </button>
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
                 { id: 'widgets', label: 'Widgets', icon: Palette, hidden: portalRole === 'agency_staff' },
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
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Operational Radar</h2>
                      <p className="text-[#9AA1C0]">Deterministic planning signals for the next 30 days.</p>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-6">
                         <div className="grid md:grid-cols-2 gap-6">
                            {radarEvents.map((event, idx) => (
                              <Card key={idx} className="bg-[#171D3A] border-white/10 p-6 space-y-4">
                                 <div className="flex items-center justify-between">
                                    <Badge variant="outline" className="text-[9px] uppercase border-white/10 text-[#6E7495]">{event.category}</Badge>
                                    <span className="text-[10px] font-mono text-[#6E7495]">{event.date}</span>
                                 </div>
                                 <h3 className="text-xl font-bold text-white">{event.name}</h3>
                                 <p className="text-xs text-[#9AA1C0] leading-relaxed italic">
                                    {event.isBridge ? "Opportunity: Bridge day detected. Potential for extended trip protection." : event.consequences.implication}
                                 </p>
                              </Card>
                            ))}
                         </div>
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-6">
                         <h3 className="text-xl font-bold flex items-center gap-2"><Search className="w-5 h-5 text-[#4FD1C5]" /> Future Planning</h3>
                         <div className="space-y-4">
                            <div className="space-y-1.5">
                               <Label className="text-[9px] uppercase font-bold text-[#6E7495]">Jurisdiction</Label>
                               <select className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-10 px-3 text-sm text-white" value={planSearch.country} onChange={e => setPlanSearch({...planSearch, country: e.target.value})}>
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
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'performance' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Network Performance</h2>
                      <p className="text-[#9AA1C0]">Growth metrics and conversion health.</p>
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
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.volume}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Policies issued</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <History className="w-5 h-5 text-purple-400" />
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.claims}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Claim requests</p>
                         </div>
                      </Card>
                   </div>

                   <div className="pt-8 border-t border-white/5 space-y-6">
                      <h3 className="text-xl font-bold font-serif">Settlement Summary</h3>
                      <div className="grid md:grid-cols-2 gap-8">
                         <Card className="bg-[#0B0F22] border-white/10 p-8 flex items-center justify-between">
                            <div className="space-y-1">
                               <p className="text-3xl font-bold text-[#4FD1C5]">₹{financialSummary.paid.toLocaleString()}</p>
                               <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Commission Paid</p>
                            </div>
                            <CheckCircle className="w-8 h-8 text-[#4FD1C5] opacity-20" />
                         </Card>
                         <Card className="bg-[#0B0F22] border-white/10 p-8 flex items-center justify-between">
                            <div className="space-y-1">
                               <p className="text-3xl font-bold text-yellow-500">₹{financialSummary.pending.toLocaleString()}</p>
                               <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Awaiting Settlement</p>
                            </div>
                            <Clock className="w-8 h-8 text-yellow-500 opacity-20" />
                         </Card>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Revenue Portfolio</h2>
                        <p className="text-[#9AA1C0]">Financial settlement and policy lifecycle.</p>
                      </div>
                      <div className="flex gap-4">
                         <Button variant="outline" className="border-white/10 hover:bg-white/5 text-[10px] font-bold uppercase tracking-widest h-12 px-6 rounded-xl">
                            <Download className="w-3.5 h-3.5 mr-2" /> Export CSV
                         </Button>
                      </div>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden text-white min-h-[400px]">
                      {realPolicies && realPolicies.length > 0 ? (
                        <table className="w-full text-left text-sm">
                          <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                            <tr>
                              <th className="px-8 py-5">Traveler / Reference</th>
                              <th className="px-8 py-5">Status</th>
                              <th className="px-8 py-5">Premium</th>
                              <th className="px-8 py-5">Settlement</th>
                              <th className="px-8 py-5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {realPolicies?.map((p: any) => (
                               <React.Fragment key={p.id}>
                               <tr className="hover:bg-white/[0.02] transition-colors">
                                  <td className="px-8 py-6">
                                    <p className="font-bold">{p.travelerName}</p>
                                    <p className="font-mono text-[10px] text-[#6E7495]">{p.policyNumber || 'PENDING'}</p>
                                  </td>
                                  <td className="px-8 py-6">
                                    <Badge variant="outline" className="text-[9px] uppercase border-white/10">{p.status}</Badge>
                                  </td>
                                  <td className="px-8 py-6 font-bold">₹{p.premiumAmount?.toLocaleString()}</td>
                                  <td className="px-8 py-6">
                                    {p.payoutStatus === 'paid' ? (
                                      <span className="text-[10px] text-[#4FD1C5] font-bold uppercase flex items-center gap-1.5"><CheckCircle className="w-3 h-3" /> Settled</span>
                                    ) : (
                                      <span className="text-[10px] text-yellow-500 font-bold uppercase flex items-center gap-1.5"><Clock className="w-3 h-3" /> In Pipeline</span>
                                    )}
                                  </td>
                                  <td className="px-8 py-6">
                                     <button onClick={() => setExpandedPolicyId(expandedPolicyId === p.id ? null : p.id)} className="text-[#6E7495] font-bold text-[9px] uppercase hover:text-white transition-colors">Audit</button>
                                  </td>
                               </tr>
                               {expandedPolicyId === p.id && (
                                 <tr>
                                   <td colSpan={5} className="px-8 py-6 bg-white/[0.01]">
                                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                         <div className="space-y-1">
                                            <p className="text-[8px] font-bold text-[#6E7495] uppercase">Commission Rate</p>
                                            <p className="text-xs font-mono">{(p.commissionRateAtSale * 100).toFixed(2)}%</p>
                                         </div>
                                         <div className="space-y-1">
                                            <p className="text-[8px] font-bold text-[#6E7495] uppercase">Partner Share</p>
                                            <p className="text-xs font-mono">₹{p.commissionAmount?.toFixed(2)}</p>
                                         </div>
                                         <div className="space-y-1">
                                            <p className="text-[8px] font-bold text-[#6E7495] uppercase">Utsavs Share</p>
                                            <p className="text-xs font-mono">₹{p.utsavsShareAmount?.toFixed(2)}</p>
                                         </div>
                                         <div className="space-y-1">
                                            <p className="text-[8px] font-bold text-[#6E7495] uppercase">Transaction ID</p>
                                            <p className="text-[9px] font-mono break-all">{p.transactionId}</p>
                                         </div>
                                      </div>
                                   </td>
                                 </tr>
                               )}
                               </React.Fragment>
                             ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-20 text-center space-y-6">
                           <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                              <FileText className="w-8 h-8 text-[#6E7495]" />
                           </div>
                           <div className="space-y-2">
                              <h3 className="text-xl font-bold">No policies issued yet</h3>
                              <p className="text-sm text-[#9AA1C0] max-w-xs mx-auto">Once policies are booked through the Sales Desk or Widget, they will appear here for settlement tracking.</p>
                           </div>
                           <Button onClick={() => setActiveTab('sales')} className="bg-[#4FD1C5] text-[#0F1428] font-bold uppercase text-[10px] tracking-widest px-8">
                              Issue First Policy
                           </Button>
                        </div>
                      )}
                   </Card>
                </div>
              )}

              {activeTab === 'sales' && (
                <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Sales Desk</h2>
                      <p className="text-[#9AA1C0]">Manual policy issuance for phone bookings.</p>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl">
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
                               <Input 
                                 placeholder="9876543210" 
                                 value={salesFormData.mobileNo} 
                                 onChange={e => setSalesFormData({...salesFormData, mobileNo: e.target.value})} 
                                 required 
                                 pattern="\d{10}"
                                 title="Mobile number must be exactly 10 digits."
                                 className="bg-[#0F1428] border-white/10" 
                               />
                            </div>
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Passport Number</Label>
                               <Input 
                                 placeholder="Z1234567" 
                                 value={salesFormData.passport} 
                                 onChange={e => setSalesFormData({...salesFormData, passport: e.target.value.toUpperCase()})} 
                                 required 
                                 pattern="[A-Z0-9]{6,12}"
                                 title="Passport must be 6-12 alphanumeric characters."
                                 className="bg-[#0F1428] border-white/10" 
                               />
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
                               <Input 
                                 placeholder="400001" 
                                 value={salesFormData.pincode} 
                                 onChange={e => setSalesFormData({...salesFormData, pincode: e.target.value})} 
                                 required 
                                 pattern="\d{6}"
                                 title="Pincode must be exactly 6 digits."
                                 className="bg-[#0F1428] border-white/10" 
                               />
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
                               <select className="w-full bg-[#0F1428] border border-white/10 rounded-md h-10 px-3 text-sm outline-none text-white" value={salesFormData.nomineeRelation} onChange={e => setSalesFormData({...salesFormData, nomineeRelation: e.target.value})}>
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
                              disabled={isFetchingQuotes || !salesFormData.startDate || !salesFormData.duration}
                              className="w-full h-12 bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/30 font-bold text-xs uppercase tracking-widest"
                            >
                               {isFetchingQuotes ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : "Calculate Premium"}
                            </Button>

                            {availablePlans.length > 0 && (
                              <div className="space-y-4">
                                 <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Select Plan</Label>
                                 <div className="grid gap-3">
                                    {availablePlans.map(plan => (
                                      <button 
                                        key={plan.planId} 
                                        type="button"
                                        onClick={() => setSelectedPlan(plan)}
                                        className={cn(
                                          "flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                                          selectedPlan?.planId === plan.planId ? "bg-[#E8A33D]/10 border-[#E8A33D]" : "bg-white/5 border-white/10 hover:border-white/20"
                                        )}
                                      >
                                         <div>
                                            <p className="font-bold text-sm text-white">{plan.name}</p>
                                            <p className="text-[10px] text-[#6E7495] uppercase">{plan.insurer}</p>
                                         </div>
                                         <p className="font-bold">₹{plan.premium.toLocaleString()}</p>
                                      </button>
                                    ))}
                                 </div>
                                 <Button type="submit" disabled={isIssuing || !selectedPlan} className="w-full h-14 bg-[#E8A33D] text-black font-bold text-lg rounded-2xl">
                                   {isIssuing ? <Loader2 className="animate-spin" /> : "Issue Policy"}
                                 </Button>
                              </div>
                            )}
                         </div>
                      </form>
                   </Card>
                </div>
              )}

              {activeTab === 'service' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2 text-left">
                      <h2 className="text-3xl font-serif font-bold">Service Desk</h2>
                      <p className="text-[#9AA1C0]">Manage claims, refunds, and policy amendments.</p>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_380px] gap-10">
                      <div className="space-y-6">
                         {supportRequests && supportRequests.length > 0 ? supportRequests.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left">
                              <div className="flex items-center justify-between">
                                 <div className="flex gap-3">
                                    <Badge className="bg-white/10 text-white font-bold text-[9px] uppercase">{req.type}</Badge>
                                    <Badge className={cn(
                                       "text-[9px] font-bold uppercase",
                                       req.status === 'open' ? "bg-yellow-500/10 text-yellow-500" : "bg-[#4FD1C5]/10 text-[#4FD1C5]"
                                    )}>{req.status?.replace('_', ' ')}</Badge>
                                 </div>
                                 <span className="text-[10px] font-mono text-[#6E7495]">Ref: {req.policyNumber}</span>
                              </div>
                              <div className="space-y-3">
                                 <h4 className="text-xl font-bold text-white">{req.subject}</h4>
                                 <p className="text-sm text-[#9AA1C0] leading-relaxed">"{req.message}"</p>
                              </div>
                              <div className="pt-6 border-t border-white/5 flex gap-4">
                                 {portalRole === 'admin' && req.status === 'open' && (
                                   <Button 
                                     onClick={() => handleResolveRequest(req.id, 'resolved')}
                                     disabled={isResolving === req.id}
                                     className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] uppercase tracking-widest h-10 px-6 rounded-xl ml-auto"
                                   >
                                      {isResolving === req.id ? <Loader2 className="animate-spin" /> : "Approve & Settle"}
                                   </Button>
                                 )}
                              </div>
                           </Card>
                         )) : (
                            <div className="py-24 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[40px] space-y-6 opacity-60">
                               <LifeBuoy className="w-12 h-12 text-[#6E7495]" />
                               <p className="text-sm font-medium">No service requests active.</p>
                            </div>
                         )}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-8">
                         <div className="space-y-2 text-left">
                           <h3 className="text-xl font-bold font-serif">New Request</h3>
                           <p className="text-xs text-[#9AA1C0]">Initiate a service event for a policy.</p>
                         </div>
                         <form onSubmit={handleSubmitService} className="space-y-6 text-left">
                            <div className="space-y-1.5">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label>
                               <Input placeholder="UTS-12345-6789" value={servicePolicyId} onChange={e => setServicePolicyId(e.currentTarget.value)} required className="bg-[#0F1428] border-white/10" />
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
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Details</Label>
                               <textarea className="w-full bg-[#0F1428] border border-white/10 rounded-xl p-4 text-sm text-white h-32 outline-none" placeholder="Reason..." value={serviceMessage} onChange={e => setServiceMessage(e.currentTarget.value)} required />
                            </div>
                            <Button type="submit" disabled={isSubmittingService} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl">
                               {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Request"}
                            </Button>
                         </form>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2 text-left">
                      <h2 className="text-3xl font-serif font-bold">Partner Network</h2>
                      <p className="text-[#9AA1C0]">Manage travel agency distribution partners and jurisdictional whitelists.</p>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-4">
                         {allAgencies?.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-8 space-y-8 text-left">
                              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                                 <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                       <h4 className="text-2xl font-bold text-white">{agency.name}</h4>
                                       <Badge className={cn(
                                         "text-[9px] uppercase font-bold",
                                         agency.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                                       )}>{agency.status?.replace('_', ' ')}</Badge>
                                    </div>
                                    <p className="text-[11px] font-mono text-[#6E7495] uppercase tracking-widest">{agency.contactEmail} · {agency.id}</p>
                                 </div>
                                 <div className="flex gap-2">
                                    {agency.status === 'pending_review' ? (
                                       <Button onClick={() => approveAgency(user.uid, agency.id, 0.12)} className="bg-white text-black font-bold h-10 px-6 rounded-xl">Approve</Button>
                                    ) : (
                                       <Button variant="outline" onClick={() => setEditingDomainsId(editingDomainsId === agency.id ? null : agency.id)} className="border-white/10 hover:bg-white/5 text-[10px] uppercase font-bold h-10 rounded-xl">
                                          <Settings2 className="w-3.5 h-3.5 mr-2" /> Permissions
                                       </Button>
                                    )}
                                    <Button variant="ghost" onClick={() => suspendAgency(user.uid, agency.id)} className="text-[#6E7495] hover:text-red-500 font-bold text-[9px] uppercase"><Ban className="w-3 h-3 mr-1" /> Suspend</Button>
                                 </div>
                              </div>

                              {editingDomainsId === agency.id && (
                                <div className="pt-8 border-t border-white/5 space-y-8 animate-in slide-in-from-top-2">
                                   <div className="grid md:grid-cols-2 gap-10">
                                      <div className="space-y-4">
                                         <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Authorized Domains</Label>
                                         <div className="flex gap-2">
                                            <Input placeholder="agency-site.com" value={newDomain} onChange={e => setNewDomain(e.currentTarget.value)} className="bg-[#0F1428] border-white/10 h-11" />
                                            <Button onClick={() => handleAddDomain(agency)} disabled={isUpdatingDomains || !newDomain} className="bg-[#4FD1C5] text-[#0F1428] h-11 px-4"><Plus className="w-4 h-4" /></Button>
                                         </div>
                                         <div className="flex flex-wrap gap-2">
                                            {agency.allowedDomains?.map((d: string) => (
                                               <Badge key={d} variant="secondary" className="bg-white/5 text-white pr-1 py-1">
                                                  {d} <button onClick={() => handleRemoveDomain(agency, d)} className="ml-1.5 p-1 hover:text-red-500 transition-colors"><Trash2 className="w-3 h-3" /></button>
                                               </Badge>
                                            ))}
                                            {!agency.allowedDomains?.length && <p className="text-xs text-[#6E7495] italic">No domains whitelisted. Widget will not load.</p>}
                                         </div>
                                      </div>
                                      <div className="space-y-4">
                                         <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Commission Rate</Label>
                                         <div className="flex items-center gap-4">
                                            <Input type="number" step="0.01" defaultValue={agency.commissionRate} onBlur={e => handleUpdateCommission(agency.id, parseFloat(e.currentTarget.value))} className="bg-[#0F1428] border-white/10 h-11 w-24 text-center font-mono" />
                                            <p className="text-sm text-[#9AA1C0] leading-tight">Fixed decimal rate. <br/> (e.g., 0.12 = 12%)</p>
                                         </div>
                                      </div>
                                   </div>
                                </div>
                              )}
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 text-left space-y-6">
                         <div className="space-y-2">
                           <h3 className="text-xl font-bold font-serif">Onboard Partner</h3>
                           <p className="text-xs text-[#9AA1C0]">Invite a new agency to the network.</p>
                         </div>
                         <form onSubmit={handleCreateAgency} className="space-y-6">
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Agency Name</Label>
                               <Input placeholder="X-Stream Travel" value={newAgencyName} onChange={e => setNewAgencyName(e.currentTarget.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Lead Professional Email</Label>
                               <Input type="email" placeholder="admin@partner.com" value={newAgencyEmail} onChange={e => setNewAgencyEmail(e.currentTarget.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <Button type="submit" disabled={isOnboarding} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl">
                               {isOnboarding ? <Loader2 className="animate-spin" /> : "Initiate Onboarding"}
                            </Button>
                         </form>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'widgets' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2 text-left">
                      <h2 className="text-3xl font-serif font-bold">Widget Management</h2>
                      <p className="text-[#9AA1C0]">Secure and customize your embedded distribution tools.</p>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_420px] gap-8">
                      <div className="space-y-6">
                         {widgets?.map((w: any) => (
                           <Card key={w.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left">
                              <div className="flex items-center justify-between">
                                 <div className="space-y-1">
                                    <p className="text-[10px] font-mono text-[#6E7495] uppercase tracking-widest">Public Key ID</p>
                                    <code className="text-xl font-mono text-[#4FD1C5] font-bold">{w.keyPrefix}</code>
                                 </div>
                                 <Badge className="bg-green-500/10 text-green-500 text-[9px] uppercase font-bold">{w.status}</Badge>
                              </div>
                              
                              <div className="p-5 bg-[#0B0F22] rounded-2xl border border-white/5 space-y-3">
                                 <p className="text-[9px] font-bold text-[#6E7495] uppercase">Embed Snippet</p>
                                 <pre className="text-[10px] font-mono text-[#9AA1C0] break-all whitespace-pre-wrap leading-relaxed">
{`<div id="utsavs-date-widget"></div>
<script 
  src="https://utsavs.com/api/v1/loader" 
  data-key="${w.keyPrefix}"
  data-country="IN"
></script>`}
                                 </pre>
                                 <Button variant="ghost" size="sm" className="text-[#4FD1C5] font-bold text-[9px] uppercase px-0 h-auto hover:bg-transparent" onClick={() => {
                                   navigator.clipboard.writeText(`<div id="utsavs-date-widget"></div>\n<script \n  src="https://utsavs.com/api/v1/loader" \n  data-key="${w.keyPrefix}"\n  data-country="IN"\n></script>`);
                                   toast({ title: "Snippet Copied" });
                                 }}><Copy className="w-3 h-3 mr-1" /> Copy Code</Button>
                              </div>

                              <div className="flex gap-4">
                                 <Button variant="outline" className="border-white/10 hover:bg-white/5 text-[9px] uppercase font-bold h-10 px-6 rounded-xl" onClick={() => rotateAgencyWidget(user.uid, w.id)}>
                                    <RefreshCw className="w-3.5 h-3.5 mr-2" /> Rotate Keys
                                 </Button>
                                 <Button variant="ghost" className="text-red-500 font-bold text-[9px] uppercase h-10 px-6" onClick={() => revokeAgencyWidget(user.uid, w.id)}>
                                    <Ban className="w-3.5 h-3.5 mr-2" /> Revoke
                                 </Button>
                              </div>
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-10 h-fit sticky top-28">
                         <div className="space-y-8">
                            <div className="flex items-center gap-3 text-[#E8A33D]">
                               <Palette className="w-6 h-6" />
                               <h4 className="font-bold text-xl font-serif">Branding</h4>
                            </div>
                            <div className="space-y-6">
                               <div className="space-y-2">
                                  <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Primary Theme Color</Label>
                                  <div className="flex gap-4">
                                     <Input type="color" value={customColor} onChange={e => setCustomColor(e.currentTarget.value)} className="w-12 h-12 p-1 bg-[#0F1428] border-white/10 rounded-lg" />
                                     <Input value={customColor} onChange={e => setCustomColor(e.currentTarget.value)} className="flex-1 bg-[#0F1428] border-white/10 font-mono text-sm" />
                                  </div>
                               </div>
                               <Button onClick={handleSaveColor} disabled={isSavingColor} className="w-full bg-[#4FD1C5] text-[#0F1428] font-bold h-12 rounded-xl">
                                  {isSavingColor ? <Loader2 className="animate-spin" /> : "Apply Brand Configuration"}
                               </Button>
                            </div>
                         </div>
                      </Card>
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
