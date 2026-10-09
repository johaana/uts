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
  UserPlus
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
  updateAgencyCommission,
  createAgencyWidget,
  createAgencyUser
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { getSource } from "@/lib/operational/source";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";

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

  // Sales & Idempotency
  const [isIssuing, setIsIssuing] = useState(false);
  const [isFetchingQuotes, setIsFetchingQuotes] = useState(false);
  const [availablePlans, setAvailablePlans] = useState<NormalizedPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<NormalizedPlan | null>(null);
  const keyRef = useRef(crypto.randomUUID().replace(/-/g, ''));
  
  const [salesFormData, setSalesFormData] = useState({
    name: "", email: "", mobileNo: "", passport: "", dob: "", age: "25",
    categoryId: "CT_01", startDate: format(addDays(startOfToday(), 7), "yyyy-MM-dd"),
    duration: "15", address: "", city: "", state: "", pincode: "", country: "India",
    nomineeName: "", nomineeRelation: "Spouse", gender: "Male"
  });

  const [expandedPolicyId, setExpandedPolicyId] = useState<string | null>(null);

  // Service Desk
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [isResolving, setIsResolving] = useState<string | null>(null);

  // Network & Admin
  const [approveRates, setApproveRates] = useState<Record<string, string>>({});
  const [newAgencyName, setNewAgencyName] = useState("");
  const [newAgencyEmail, setNewAgencyEmail] = useState("");
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [editingDomainsId, setEditingDomainsId] = useState<string | null>(null);
  const [newDomain, setNewDomain] = useState("");
  const [isUpdatingDomains, setIsUpdatingDomains] = useState(false);
  const [customColor, setCustomColor] = useState("#E8A33D");
  const [isSavingColor, setIsSavingColor] = useState(false);

  // Admin User Creation
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<'agency_owner' | 'agency_staff' | 'admin'>('agency_staff');
  const [newUserAgencyId, setNewUserAgencyId] = useState("");
  const [isCreatingUser, setIsCreatingUser] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) email = window.prompt('Confirm email:');
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            window.localStorage.removeItem('emailForSignIn');
            toast({ title: "Session Verified" });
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
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (user && db) resolvePermissions();
  }, [user, db]);

  useEffect(() => {
    const fetchRadar = async () => {
      const source = getSource();
      const records = await source.getRecords();
      const today = startOfToday();
      const limitDate = addDays(today, 30);
      setRadarEvents(records.filter(r => isAfter(new Date(r.date + 'T00:00:00'), today) && new Date(r.date + 'T00:00:00') <= limitDate));
    };
    fetchRadar();
  }, []);

  const runAdmin = async (label: string, fn: (token: string) => Promise<{ success: boolean; error?: string }>) => {
    if (!user) return;
    const res = await fn(await user.getIdToken());
    toast({ 
      title: res.success ? `${label}: done` : `${label}: failed`, 
      description: res.success ? undefined : res.error, 
      variant: res.success ? undefined : 'destructive' 
    });
  };

  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

  const financialSummary = useMemo(() => {
    if (!realPolicies) return { total: 0, paid: 0, pending: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    const commission = issued.reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const paid = issued.filter((p: any) => p.payoutStatus === 'paid').reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    return { total, paid, pending: commission - paid, volume: issued.length, claims: realPolicies.filter((p: any) => p.status === 'claim_filed').length };
  }, [realPolicies]);

  const handleGetQuotes = async () => {
    if (!user) return;
    setIsFetchingQuotes(true);
    try {
      const token = await user.getIdToken();
      const res = await getQuotesAuthenticated(token, { age: salesFormData.age, duration: salesFormData.duration, categoryId: salesFormData.categoryId });
      if (res.success) {
        setAvailablePlans(res.data);
        if (res.data.length > 0) setSelectedPlan(res.data[0]);
      } else {
        toast({ title: "Quote Error", description: res.error, variant: "destructive" });
      }
    } finally { setIsFetchingQuotes(false); }
  };

  const handleManualSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPlan) return;
    setIsIssuing(true);
    const payload = { ...salesFormData, planId: selectedPlan.planId, premium: selectedPlan.premium, insurerId: selectedPlan.insurerId };
    try {
      const token = await user.getIdToken();
      const res: any = await issuePolicyAuthenticated(payload, token, keyRef.current);
      if (res.success) {
        keyRef.current = crypto.randomUUID().replace(/-/g, '');
        toast({ title: "Policy Issued", description: res.warning ? `Policy issued; ledger confirmation pending (ref ${res.ref})` : `Ref: ${res.policyNumber}` });
        setActiveTab('portfolio');
      } else {
        toast({ title: "Issuance Error", description: res.msg || res.error, variant: "destructive" });
      }
    } finally { setIsIssuing(false); }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsCreatingUser(true);
    try {
      const token = await user.getIdToken();
      const res = await createAgencyUser(token, { email: newUserEmail, role: newUserRole, agencyId: newUserRole === 'admin' ? null : newUserAgencyId });
      if (res.success) {
        toast({ title: "User Created", description: `UID: ${res.uid}` });
        setNewUserEmail("");
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } finally { setIsCreatingUser(false); }
  };

  const handleAddDomain = async (agency: any) => {
    if (!user || !newDomain) return;
    setIsUpdatingDomains(true);
    const token = await user.getIdToken();
    const current = agency.allowedDomains || [];
    await updateAgencyDomains(token, agency.id, [...current, newDomain]);
    setNewDomain("");
    setIsUpdatingDomains(false);
  };

  const handleRemoveDomain = async (agency: any, domain: string) => {
    if (!user) return;
    const token = await user.getIdToken();
    const current = agency.allowedDomains || [];
    await updateAgencyDomains(token, agency.id, current.filter((d: string) => d !== domain));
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
           <Card className="w-full max-w-md bg-[#171D3A] border-white/10 shadow-2xl rounded-[32px] overflow-hidden text-left">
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
                    <form onSubmit={(e) => { e.preventDefault(); setIsSendingLink(true); sendSignInLinkToEmail(auth, loginEmail, { url: window.location.href, handleCodeInApp: true }).then(() => { window.localStorage.setItem('emailForSignIn', loginEmail); setIsLinkSent(true); }).catch(err => toast({ title: "Error", description: err.message, variant: "destructive" })).finally(() => setIsSendingLink(false)); }} className="space-y-6">
                       <div className="space-y-2">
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
                   <div className="grid md:grid-cols-2 gap-6">
                      {radarEvents.map((event, idx) => (
                        <Card key={idx} className="bg-[#171D3A] border-white/10 p-6 space-y-4">
                           <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-[9px] uppercase border-white/10 text-[#6E7495]">{event.category}</Badge>
                              <span className="text-[10px] font-mono text-[#6E7495]">{event.date}</span>
                           </div>
                           <h3 className="text-xl font-bold text-white">{event.name}</h3>
                           <p className="text-xs text-[#9AA1C0] leading-relaxed italic">"{event.consequences.implication}"</p>
                        </Card>
                      ))}
                   </div>
                </div>
              )}

              {activeTab === 'performance' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <TrendingUp className="w-5 h-5 text-[#4FD1C5]" />
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">₹{financialSummary.total.toLocaleString()}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Gross Portfolio Value</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <Users className="w-5 h-5 text-[#E8A33D]" />
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.volume}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Policies issued</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <History className="w-5 h-5 text-purple-400" />
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.claims}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Claim requests</p>
                         </div>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <h2 className="text-3xl font-serif font-bold">Revenue Portfolio</h2>
                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden text-white min-h-[400px]">
                      {realPolicies && realPolicies.length > 0 ? (
                        <table className="w-full text-left text-sm">
                          <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                            <tr><th className="px-8 py-5">Traveler</th><th className="px-8 py-5">Status</th><th className="px-8 py-5">Premium</th><th className="px-8 py-5">Settlement</th><th className="px-8 py-5">Action</th></tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {realPolicies?.map((p: any) => (
                               <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                                  <td className="px-8 py-6"><p className="font-bold">{p.travelerName}</p><p className="font-mono text-[10px] text-[#6E7495]">{p.policyNumber || 'PENDING'}</p></td>
                                  <td className="px-8 py-6"><Badge variant="outline" className="text-[9px] uppercase border-white/10">{p.status}</Badge></td>
                                  <td className="px-8 py-6 font-bold">₹{p.premiumAmount?.toLocaleString()}</td>
                                  <td className="px-8 py-6">{p.payoutStatus === 'paid' ? <span className="text-[10px] text-[#4FD1C5] font-bold uppercase flex items-center gap-1.5"><CheckCircle className="w-3 h-3" /> Settled</span> : <span className="text-[10px] text-yellow-500 font-bold uppercase flex items-center gap-1.5"><Clock className="w-3 h-3" /> In Pipeline</span>}</td>
                                  <td className="px-8 py-6"><button onClick={() => setExpandedPolicyId(expandedPolicyId === p.id ? null : p.id)} className="text-[#6E7495] font-bold text-[9px] uppercase">Audit</button></td>
                               </tr>
                             ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-20 text-center space-y-6 opacity-60"><FileText className="w-12 h-12 text-[#6E7495]" /><p className="text-sm">No policies issued yet.</p></div>
                      )}
                   </Card>
                </div>
              )}

              {activeTab === 'sales' && (
                <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-right-4">
                   <h2 className="text-3xl font-serif font-bold">Sales Desk</h2>
                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                      <form onSubmit={handleManualSale} className="p-8 md:p-10 space-y-8">
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Traveler Name</Label><Input value={salesFormData.name} onChange={e => setSalesFormData({...salesFormData, name: e.target.value})} required className="bg-[#0F1428] border-white/10" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Passport Number</Label><Input placeholder="A1234567" value={salesFormData.passport} onChange={e => setSalesFormData({...salesFormData, passport: e.target.value.toUpperCase()})} required pattern="[A-Z0-9]{5,15}" className="bg-[#0F1428] border-white/10" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Departure Date</Label><Input type="date" value={salesFormData.startDate} onChange={e => setSalesFormData({...salesFormData, startDate: e.target.value})} required className="bg-[#0F1428] border-white/10" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Duration (Days)</Label><Input type="number" value={salesFormData.duration} onChange={e => setSalesFormData({...salesFormData, duration: e.target.value})} required className="bg-[#0F1428] border-white/10" /></div>
                         </div>
                         <div className="pt-6 border-t border-white/5 space-y-6">
                            <Button type="button" onClick={handleGetQuotes} disabled={isFetchingQuotes} className="w-full bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/30 font-bold text-[10px] uppercase">Calculate Premium</Button>
                            {availablePlans.length > 0 && (
                              <div className="space-y-4">
                                 {availablePlans.map(plan => (
                                   <button key={plan.planId} type="button" onClick={() => setSelectedPlan(plan)} className={cn("w-full flex items-center justify-between p-4 rounded-xl border transition-all", selectedPlan?.planId === plan.planId ? "bg-[#E8A33D]/10 border-[#E8A33D]" : "bg-white/5 border-white/10")}>
                                      <div className="text-left"><p className="font-bold text-white">{plan.name}</p><p className="text-[9px] uppercase">{plan.insurer}</p></div>
                                      <p className="font-bold text-lg">₹{plan.premium.toLocaleString()}</p>
                                   </button>
                                 ))}
                                 <Button type="submit" disabled={isIssuing} className="w-full h-14 bg-[#E8A33D] text-black font-bold text-lg rounded-2xl">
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
                   <h2 className="text-3xl font-serif font-bold">Service Desk</h2>
                   <div className="grid lg:grid-cols-[1fr_380px] gap-10">
                      <div className="space-y-6">
                         {supportRequests?.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left">
                              <div className="flex items-center justify-between"><Badge className="bg-white/10 text-white uppercase text-[9px]">{req.type}</Badge><span className="text-[10px] font-mono text-[#6E7495]">Ref: {req.policyNumber}</span></div>
                              <h4 className="text-xl font-bold text-white">{req.subject}</h4>
                              <p className="text-sm text-[#9AA1C0]">"{req.message}"</p>
                              {portalRole === 'admin' && req.status === 'open' && (
                                <div className="pt-6 border-t border-white/5 flex gap-4">
                                   <Button onClick={() => handleResolveRequest(req.id, 'resolved')} className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] uppercase h-10 px-6 ml-auto">Mark Resolved</Button>
                                </div>
                              )}
                           </Card>
                         ))}
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-4">
                         {allAgencies?.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-8 space-y-8 text-left">
                              <div className="flex justify-between items-start gap-6">
                                 <div className="space-y-2">
                                    <h4 className="text-2xl font-bold text-white">{agency.name}</h4>
                                    <p className="text-[10px] font-mono text-[#6E7495] uppercase">{agency.contactEmail} · {agency.id}</p>
                                 </div>
                                 <div className="flex gap-2">
                                    {agency.status === 'pending_review' ? (
                                       <div className="flex gap-2 items-center">
                                          <Input type="number" placeholder="12" className="w-16 h-10 bg-[#0F1428] border-white/10" value={approveRates[agency.id] || ""} onChange={e => setApproveRates({...approveRates, [agency.id]: e.target.value})} />
                                          <Button onClick={() => runAdmin('Approve', t => approveAgency(t, agency.id, Number(approveRates[agency.id])/100))} disabled={!approveRates[agency.id]} className="bg-white text-black font-bold h-10 px-4">Approve</Button>
                                       </div>
                                    ) : (
                                       <Button variant="ghost" onClick={() => runAdmin('Suspend', t => suspendAgency(t, agency.id))} className="text-[#6E7495] hover:text-red-500 font-bold text-[9px] uppercase"><Ban className="w-3 h-3 mr-1" /> Suspend</Button>
                                    )}
                                 </div>
                              </div>
                              <div className="pt-6 border-t border-white/5 flex gap-4">
                                <Button onClick={() => runAdmin('Widget', t => createAgencyWidget(t, agency.id))} className="bg-white/5 hover:bg-white/10 border-white/10 text-[9px] uppercase font-bold h-10 px-6 rounded-xl">Create Widget ID</Button>
                                <Button variant="outline" onClick={() => setEditingDomainsId(editingDomainsId === agency.id ? null : agency.id)} className="border-white/10 text-[9px] uppercase font-bold h-10 px-6"><Settings2 className="w-3.5 h-3.5 mr-2" /> Permissions</Button>
                              </div>
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-12">
                         <div className="space-y-6">
                            <h3 className="text-xl font-bold flex items-center gap-2"><UserPlus className="w-5 h-5" /> Create Access</h3>
                            <form onSubmit={handleCreateUser} className="space-y-4">
                               <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Email</Label><Input value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} required className="bg-[#0F1428] border-white/10 h-11" /></div>
                               <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Role</Label><select className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-11 px-3 text-sm text-white" value={newUserRole} onChange={e => setNewUserRole(e.target.value as any)}><option value="agency_owner">Agency Owner</option><option value="agency_staff">Agency Staff</option><option value="admin">Principal Admin</option></select></div>
                               {newUserRole !== 'admin' && (
                                 <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Agency ID</Label><Input value={newUserAgencyId} onChange={e => setNewUserAgencyId(e.target.value)} required className="bg-[#0F1428] border-white/10 h-11" /></div>
                               )}
                               <Button type="submit" disabled={isCreatingUser} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl">{isCreatingUser ? <Loader2 className="animate-spin" /> : "Create User"}</Button>
                            </form>
                         </div>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'widgets' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="grid lg:grid-cols-[1fr_420px] gap-8">
                      <div className="space-y-6">
                         {widgets?.map((w: any) => (
                           <Card key={w.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left">
                              <div className="flex items-center justify-between"><code className="text-xl font-mono text-[#4FD1C5] font-bold">{w.keyPrefix}</code><Badge className="bg-green-500/10 text-green-500 uppercase text-[9px]">{w.status}</Badge></div>
                              <div className="p-5 bg-[#0B0F22] rounded-2xl border border-white/5 space-y-3">
                                 <p className="text-[9px] font-bold text-[#6E7495] uppercase">Embed Snippet</p>
                                 <pre className="text-[10px] font-mono text-[#9AA1C0] break-all whitespace-pre-wrap">{`<div id="utsavs-date-widget"></div>\n<script \n  src="https://www.utsavs.com/api/v1/loader" \n  data-widget="${w.keyPrefix}"\n  data-country="IN"\n></script>`}</pre>
                                 <Button variant="ghost" className="text-[#4FD1C5] font-bold text-[9px] uppercase px-0 h-auto" onClick={() => { navigator.clipboard.writeText(`<div id="utsavs-date-widget"></div>\n<script \n  src="https://www.utsavs.com/api/v1/loader" \n  data-widget="${w.keyPrefix}"\n  data-country="IN"\n></script>`); toast({ title: "Snippet Copied" }); }}><Copy className="w-3 h-3 mr-1" /> Copy Code</Button>
                              </div>
                              <div className="flex gap-4">
                                 <Button variant="outline" onClick={() => runAdmin('Rotate', t => rotateAgencyWidget(t, w.id))} className="border-white/10 text-[9px] uppercase font-bold h-10 px-6 rounded-xl">Rotate Key</Button>
                                 <Button variant="ghost" onClick={() => runAdmin('Revoke', t => revokeAgencyWidget(t, w.id))} className="text-red-500 font-bold text-[9px] uppercase h-10 px-6">Revoke</Button>
                              </div>
                           </Card>
                         ))}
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
