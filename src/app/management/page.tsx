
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
  ArrowRight,
  LogOut,
  AlertCircle,
  Code,
  Globe,
  Trash2,
  RefreshCw,
  Copy,
  Settings,
  MessageSquare,
  Search,
  ChevronDown,
  Info,
  Calendar,
  Zap,
  Handshake,
  DollarSign,
  LifeBuoy,
  XCircle,
  Clock,
  History,
  Check,
  Ban,
  ExternalLink,
  Shield,
  Terminal,
  MousePointerClick,
  ChevronRight,
  Plane,
  Layers,
  ChevronUp,
  Download,
  BarChart3,
  TrendingUp,
  CreditCard,
  FileSpreadsheet,
  PieChart,
  Palette,
  FileBox,
  HelpCircle,
  Trophy,
  Stethoscope,
  Link as LinkIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { getFirestore, useCollection, useUser, getAuth } from "@/firebase";
import { collection, doc, getDoc, query, where, orderBy, limit, addDoc, serverTimestamp } from "firebase/firestore";
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signOut } from "firebase/auth";
import { 
  requestAgencyOnboarding, 
  createAgencyWidget, 
  revokeAgencyWidget, 
  rotateAgencyWidget, 
  updateAgencyDomains,
  createSupportRequest,
  updateSupportRequestStatus,
  recordPayout,
  approveAgency,
  suspendAgency,
  queryFutureIntel,
  updateAgencyBranding,
  generateClaimBundle
} from "./actions";
import { issuePolicyAuthenticated } from "@/app/international-insurance/orchestrator";
import { getAsegoPlans, NormalizedPlan } from "@/app/international-insurance/actions";
import { allEvents } from "@/lib/festival-data";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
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
  const [isCreatingWidget, setIsCreatingWidget] = useState(false);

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
    passport: "",
    dob: "",
    age: "25",
    categoryId: "CT_01",
    startDate: format(addDays(startOfToday(), 7), "yyyy-MM-dd"),
    duration: "15",
    nomineeName: "",
    nomineeRelation: "Spouse"
  });

  const [expandedPolicyId, setExpandedPolicyId] = useState<string | null>(null);

  // Service Desk States
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [isResolving, setIsResolving] = useState<string | null>(null);
  const [isBundling, setIsBundling] = useState<string | null>(null);
  const [payoutRef, setPayoutRef] = useState("");
  const [isSettling, setIsSettling] = useState(false);

  // Onboarding States
  const [newAgencyName, setNewAgencyName] = useState("");
  const [newAgencyEmail, setNewAgencyEmail] = useState("");
  const [isOnboarding, setIsOnboarding] = useState(false);

  // Source Monitor (Step 2 Preview)
  const sourceMonitors = [
    { id: 'src_ca', name: 'Canada IRCC (Student Visa)', status: 'changed', diff: '+2 sentences added to proof-of-funds requirement.', lastPing: '10m ago' },
    { id: 'src_uk', name: 'UK Home Office (Arrival Window)', status: 'stable', diff: null, lastPing: '22m ago' },
    { id: 'src_in', name: 'Gazette of India (Holiday List)', status: 'stable', diff: null, lastPing: '1h ago' }
  ];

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

  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

  const financialSummary = useMemo(() => {
    if (!realPolicies) return { total: 0, paid: 0, pending: 0, commission: 0, netPremium: 0, gst: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued' || p.status === 'claim_filed' || p.status === 'refund_pending');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    const commission = issued.reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const paid = issued.filter((p: any) => p.payoutStatus === 'paid').reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0);
    const pending = commission - paid;
    const gst = total * (0.18 / 1.18);
    const netPremium = total - gst;
    const claims = realPolicies.filter((p: any) => p.status === 'claim_filed').length;
    return { total, paid, pending, commission, netPremium, gst, volume: realPolicies.length, claims };
  }, [realPolicies]);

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

  const handleDownloadBundle = async (requestId: string) => {
      if (!user) return;
      setIsBundling(requestId);
      try {
          const token = await user.getIdToken();
          const bundle = await generateClaimBundle(token, requestId);
          console.log("CLAIM BUNDLE READY:", bundle);
          toast({ title: "Claim Bundle Generated", description: `Reference: ${bundle.bundleId}. Ready for Asego submission.` });
      } catch (err: any) {
          toast({ title: "Bundling Error", variant: "destructive" });
      } finally {
          setIsBundling(null);
      }
  };

  const handleGetQuotes = async () => {
    setIsFetchingQuotes(true);
    try {
      const res = await getAsegoPlans({
        age: salesFormData.age,
        duration: salesFormData.duration,
        categoryId: salesFormData.categoryId
      }, { partnerId: '', sign: 'PROTOTYPE', reference: 'PROTOTYPE' });
      
      if (res.success) {
        setAvailablePlans(res.data);
        if (res.data.length > 0) setSelectedPlan(res.data[0]);
        toast({ title: "Quotes Updated" });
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
    const idempotencyKey = `PS_${Date.now()}`;
    const payload = { 
      ...salesFormData, 
      planId: selectedPlan.planId, 
      premium: selectedPlan.premium,
      insurerId: selectedPlan.insurerId 
    };

    try {
      const token = await user.getIdToken();
      const res = await issuePolicyAuthenticated(payload, token, idempotencyKey);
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

  const handleSettlePayouts = async () => {
    if (!user || !payoutRef) return;
    setIsSettling(true);
    try {
      const unsettledIds = realPolicies?.filter((p: any) => p.payoutStatus === 'unsettled' && p.status === 'issued').map((p: any) => p.id) || [];
      if (unsettledIds.length === 0) {
        toast({ title: "No pending settlements" });
        return;
      }
      const token = await user.getIdToken();
      const res = await recordPayout(token, { transactionIds: unsettledIds, payoutRef });
      if (res.success) {
        toast({ title: "Payout Recorded", description: `Commission settled for ${unsettledIds.length} policies.` });
        setPayoutRef("");
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsSettling(false);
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
        subject: `${serviceType.toUpperCase()} Request for ${servicePolicyId}`,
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

  const handleCreateWidget = async (agencyId: string) => {
    if (!user) return;
    setIsCreatingWidget(true);
    try {
      const token = await user.getIdToken();
      const res = await createAgencyWidget(token, agencyId);
      if (res.success) {
        setGeneratedKey(res.rawKey);
        toast({ title: "Widget Identity Created" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsCreatingWidget(false);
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
              <p className="text-[#9AA1C0] font-medium">{user.email}</p>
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
                 { id: 'team', label: 'Team', icon: Users, hidden: portalRole === 'agency_staff' },
                 { id: 'agencies', label: 'Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Customization', icon: Palette, hidden: portalRole === 'agency_staff' },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:bg-white/5")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-8 text-left">
              
              {/* RADAR VIEW */}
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
                         <div className="space-y-4">
                            <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-start gap-4">
                               <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                               <div className="space-y-1">
                                  <p className="text-sm font-bold text-white">Date Drift Alert: Eid-ul-Adha</p>
                                  <p className="text-xs text-[#9AA1C0] leading-relaxed">The lunar observation has shifted by 24 hours in MENA jurisdictions. Audit your active travel policies for the week of June 15.</p>
                               </div>
                            </div>
                            
                            {/* Source Monitor Section */}
                            <Card className="bg-[#1E2650]/40 border-white/5 rounded-2xl overflow-hidden">
                               <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#4FD1C5]">Automated Source Monitor</span>
                                  <Badge className="bg-[#4FD1C5]/10 text-[#4FD1C5] text-[8px] font-bold">LIVE</Badge>
                               </div>
                               <div className="divide-y divide-white/5">
                                  {sourceMonitors.map(src => (
                                    <div key={src.id} className="p-4 flex items-center justify-between group">
                                       <div className="space-y-1">
                                          <div className="flex items-center gap-2">
                                             <span className="text-xs font-bold text-white">{src.name}</span>
                                             {src.status === 'changed' && <Badge className="bg-orange-500/20 text-orange-500 text-[7px] font-bold uppercase">Change Detected</Badge>}
                                          </div>
                                          <p className="text-[10px] text-[#6E7495]">Last checked: {src.lastPing}</p>
                                          {src.diff && (
                                            <div className="mt-2 p-2 bg-white/5 rounded border border-white/5 font-mono text-[9px] text-[#9AA1C0]">
                                               {src.diff}
                                            </div>
                                          )}
                                       </div>
                                       {src.status === 'changed' && (
                                         <Button variant="ghost" size="sm" className="text-[#E8A33D] font-bold text-[9px] uppercase tracking-widest hover:bg-white/5">Verify & Publish</Button>
                                       )}
                                    </div>
                                  ))}
                               </div>
                            </Card>
                         </div>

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
                                    <Button variant="ghost" className="w-full h-8 text-[9px] font-bold uppercase tracking-widest text-[#E8A33D] hover:bg-white/5"><Download className="w-3 h-3 mr-2" /> Share Client Summary</Button>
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

              {/* PERFORMANCE VIEW */}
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
                            <Badge className="bg-green-500/10 text-green-500 text-[9px]">+14.2%</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">₹{(financialSummary.total * 0.85).toLocaleString()}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Rolling 30-Day Gross</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <UsersIcon className="w-5 h-5 text-[#E8A33D]" />
                            <Badge className="bg-white/5 text-[#9AA1C0] text-[9px]">Stable</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.volume}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Policies Active</p>
                         </div>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                         <div className="flex items-center justify-between">
                            <History className="w-5 h-5 text-purple-400" />
                            <Badge className="bg-red-500/10 text-red-500 text-[9px]">Risk Flag</Badge>
                         </div>
                         <div className="space-y-1">
                            <p className="text-4xl font-bold font-serif">{financialSummary.claims}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Pending Claims</p>
                         </div>
                      </Card>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden p-8">
                      <div className="flex items-center justify-between mb-12">
                         <h4 className="text-xl font-bold font-serif">Distribution Mix</h4>
                         <p className="text-xs text-[#6E7495]">Channel attribution breakdown</p>
                      </div>
                      <div className="grid md:grid-cols-2 gap-12 items-center">
                         <div className="relative aspect-square max-w-[240px] mx-auto">
                            <div className="absolute inset-0 rounded-full border-[20px] border-[#E8A33D]/20" />
                            <div className="absolute inset-0 rounded-full border-[20px] border-[#4FD1C5] border-t-transparent border-l-transparent border-r-transparent rotate-[45deg]" />
                         </div>
                         <div className="space-y-6">
                            {[
                              { label: 'Partner Widgets', val: '68%', color: 'bg-[#4FD1C5]' },
                              { label: 'Portal Sales', val: '24%', color: 'bg-[#E8A33D]' },
                              { label: 'API Direct', val: '8%', color: 'bg-white/10' }
                            ].map(item => (
                              <div key={item.label} className="flex items-center justify-between">
                                 <div className="flex items-center gap-3">
                                    <div className={cn("w-3 h-3 rounded-full", item.color)} />
                                    <span className="text-sm font-bold text-white">{item.label}</span>
                                 </div>
                                 <span className="text-sm font-mono text-[#9AA1C0]">{item.val}</span>
                              </div>
                            ))}
                         </div>
                      </div>
                   </Card>
                </div>
              )}

              {/* PORTFOLIO */}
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

                   <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <Card className="bg-[#171D3A] border-white/10 p-6 rounded-2xl space-y-2">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Gross Premium</p>
                        <p className="text-3xl font-bold font-serif text-white">₹{financialSummary.total.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-6 rounded-2xl space-y-2">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Net (Pre-GST)</p>
                        <p className="text-3xl font-bold font-serif text-white">₹{financialSummary.netPremium.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-6 rounded-2xl space-y-2 border-l-4 border-l-[#E8A33D]">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#E8A33D]">Comm. (Pending)</p>
                        <p className="text-3xl font-bold font-serif text-[#E8A33D]">₹{financialSummary.pending.toLocaleString()}</p>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-6 rounded-2xl space-y-2 border-l-4 border-l-[#4FD1C5]">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#4FD1C5]">Comm. (Paid)</p>
                        <p className="text-3xl font-bold font-serif text-[#4FD1C5]">₹{financialSummary.paid.toLocaleString()}</p>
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
                                        )}>{p.status.replace('_', ' ')}</Badge>
                                      </td>
                                      <td className="px-8 py-6">
                                         <div className="space-y-0.5">
                                            <p className="font-bold">₹{p.premiumAmount.toLocaleString()}</p>
                                            <p className="text-[10px] text-[#6E7495]">Comm: ₹{p.commissionAmount?.toLocaleString()} ({p.commissionRateAtSale * 100}%)</p>
                                         </div>
                                      </td>
                                      <td className="px-8 py-6">
                                        {p.payoutStatus === 'paid' ? (
                                          <div className="flex items-center gap-2 text-[#4FD1C5]">
                                             <CheckCircle2 className="w-3.5 h-3.5" />
                                             <span className="text-[10px] font-bold uppercase">Settled ({p.payoutId})</span>
                                          </div>
                                        ) : p.payoutStatus === 'n_a' ? (
                                          <span className="text-[10px] text-[#6E7495] font-bold uppercase">REVERSED</span>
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
                                      <tr>
                                         <td colSpan={5} className="bg-black/20 px-8 py-8">
                                            <div className="max-w-2xl space-y-6">
                                               <p className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">Policy Lifecycle Log</p>
                                               <div className="space-y-4 relative border-l border-white/10 pl-6 ml-2">
                                                  <div className="relative">
                                                     <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-[#4FD1C5]" />
                                                     <p className="text-xs font-bold text-white">Policy Issued</p>
                                                     <p className="text-[10px] text-[#6E7495]">{p.createdAt?.toDate().toLocaleString()} · via {p.attribution?.source?.replace('_', ' ')}</p>
                                                  </div>
                                                  {p.status === 'claim_filed' && (
                                                    <div className="relative">
                                                      <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-yellow-500" />
                                                      <p className="text-xs font-bold text-white">Claim Documentation Submitted</p>
                                                      <p className="text-[10px] text-[#6E7495]">{p.updatedAt?.toDate().toLocaleString()} · System Internal Ref: {p.txRef}</p>
                                                    </div>
                                                  )}
                                                  {p.payoutStatus === 'paid' && (
                                                    <div className="relative">
                                                       <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-green-500" />
                                                       <p className="text-xs font-bold text-white">Commission Settled</p>
                                                       <p className="text-[10px] text-[#6E7495]">{p.payoutDate?.toDate().toLocaleString()} · Ref: {p.payoutId}</p>
                                                    </div>
                                                  )}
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
                      <Card className="bg-[#171D3A] border-dashed border-white/10 p-10 rounded-3xl">
                         <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="space-y-2 text-left">
                               <h4 className="text-xl font-bold">Settle Outstanding Commissions</h4>
                               <p className="text-sm text-[#9AA1C0]">Bulk finalize payments for all unsettled 'Issued' records.</p>
                            </div>
                            <div className="flex gap-4 w-full md:w-auto">
                               <Input placeholder="Transaction Ref / UTR" value={payoutRef} onChange={e => setPayoutRef(e.target.value)} className="bg-[#0F1428] border-white/10" />
                               <Button onClick={handleSettlePayouts} disabled={isSettling || !payoutRef} className="bg-white text-black font-bold h-10 px-8 rounded-xl whitespace-nowrap">
                                  {isSettling ? <Loader2 className="animate-spin" /> : "Mark Paid"}
                               </Button>
                            </div>
                         </div>
                      </Card>
                    )}
                </div>
              )}

              {/* SALES DESK */}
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
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Passport Number</Label>
                                    <Input placeholder="Z1234567" value={salesFormData.passport} onChange={e => setSalesFormData({...salesFormData, passport: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Departure Date</Label>
                                    <Input type="date" value={salesFormData.startDate} onChange={e => setSalesFormData({...salesFormData, startDate: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Duration (Days)</Label>
                                    <Input type="number" value={salesFormData.duration} onChange={e => setSalesFormData({...salesFormData, duration: e.target.value})} required className="bg-[#0F1428] border-white/10" />
                                 </div>
                              </div>

                              <div className="pt-6 border-t border-white/5 space-y-6">
                                 <Button 
                                   type="button" 
                                   onClick={handleGetQuotes} 
                                   disabled={isFetchingQuotes || !salesFormData.startDate || !salesFormData.duration}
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

                           <div className="bg-[#1E2650] p-8 border-l border-white/5 flex flex-col justify-between text-left">
                              <div className="space-y-8">
                                 <div className="space-y-4">
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Quick Issuance</span>
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-4">
                                       <p className="text-xs text-[#4FD1C5] font-bold">Standard Route</p>
                                       <p className="text-[10px] text-[#9AA1C0] leading-relaxed">Direct API issuance via Asego engine. Policy numbers generated instantly for confirmed transactions.</p>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </Card>
                   ) : (
                     <Card className="bg-[#171D3A] border-white/10 rounded-3xl p-10 space-y-10">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                           <div className="space-y-6">
                              <div className="space-y-2">
                                 <h3 className="text-2xl font-bold font-serif">Institutional Desk</h3>
                                 <p className="text-sm text-[#9AA1C0]">Secure manifest handling for high-value group cohorts.</p>
                              </div>
                              <ul className="space-y-4">
                                 {[
                                   { label: "Sports Tours", icon: Trophy, desc: "Tournament-wide coverage for teams and staff." },
                                   { label: "Educational Cohorts", icon: Users, desc: "F1/J1 visa-compliant plans for student groups." },
                                   { label: "MICE & Events", icon: MapPin, desc: "Corporate retreats and massive-scale gatherings." }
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
                           <div className="p-8 border-2 border-dashed border-white/10 rounded-[32px] bg-white/5 space-y-8 text-center">
                              <div className="space-y-2">
                                 <FileSpreadsheet className="w-12 h-12 mx-auto text-[#4FD1C5] opacity-40" />
                                 <h4 className="font-bold">Managed Manifest Upload</h4>
                                 <p className="text-[11px] text-[#9AA1C0] px-8 leading-relaxed">Privacy Guard Active: Manifests are stored internally. No client data is shared with insurer APIs until manual verification.</p>
                              </div>
                              <Button className="w-full h-12 bg-[#4FD1C5] text-[#0F1428] font-bold uppercase text-[10px] tracking-widest rounded-xl">
                                 Upload Group CSV (Inquiry Only)
                              </Button>
                           </div>
                        </div>
                     </Card>
                   )}
                </div>
              )}

              {/* NETWORK (Admins Only) */}
              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                         <h2 className="text-3xl font-serif font-bold">Partner Network</h2>
                         <p className="text-[#9AA1C0]">Onboard and manage travel agency distribution partners.</p>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-4">
                         {allAgencies?.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-6 flex flex-col md:flex-row justify-between gap-6 group">
                              <div className="space-y-3">
                                 <div className="flex items-center gap-3">
                                    <h4 className="text-xl font-bold text-white">{agency.name}</h4>
                                    <Badge className={cn(
                                      "text-[9px] uppercase font-bold",
                                      agency.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                                    )}>{agency.status.replace('_', ' ')}</Badge>
                                 </div>
                                 <div className="flex flex-wrap gap-4 text-xs text-[#9AA1C0]">
                                    <span className="flex items-center gap-1.5"><Handshake className="w-3.5 h-3.5" /> Comm: {agency.commissionRate ? (agency.commissionRate * 100).toFixed(1) + '%' : 'PENDING'}</span>
                                    <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> Total Paid: ₹{agency.totalCommissionPaid?.toLocaleString()}</span>
                                 </div>
                                 <div className="flex flex-wrap gap-2 pt-2">
                                    {agency.allowedDomains?.map((d: string) => (
                                      <Badge key={d} variant="outline" className="text-[9px] border-white/10 text-[#6E7495]">{d}</Badge>
                                    ))}
                                 </div>
                              </div>
                              <div className="flex items-center gap-2">
                                 <Button variant="ghost" size="sm" onClick={() => { setActiveTab('widgets'); }} className="text-[#4FD1C5] font-bold text-[9px] uppercase tracking-widest">Setup Widget</Button>
                                 {agency.status === 'pending_review' ? (
                                   <Button size="sm" onClick={() => approveAgency(user.uid, agency.id, 0.12)} className="bg-white text-black font-bold h-8 text-[9px] uppercase tracking-widest px-4">Approve (12%)</Button>
                                 ) : (
                                   <Button variant="ghost" size="sm" onClick={() => suspendAgency(user.uid, agency.id)} className="text-red-500 font-bold text-[9px] uppercase tracking-widest">Suspend</Button>
                                 )}
                              </div>
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28">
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

              {/* CUSTOMIZATION / WIDGETS (Admin/Owner) */}
              {activeTab === 'widgets' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Widget Customization</h2>
                        <p className="text-[#9AA1C0]">Manage security keys and white-label your embedded experiences.</p>
                      </div>
                   </div>

                   <div className="grid lg:grid-cols-2 gap-8">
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

                      <Card className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
                         <div className="flex items-center gap-3 text-white/60">
                            <HelpCircle className="w-5 h-5" />
                            <h4 className="font-bold text-sm uppercase tracking-widest">Configuration Instructions</h4>
                         </div>
                         <div className="space-y-4 text-xs text-[#9AA1C0] leading-relaxed">
                            <p>Apply your agency's brand identity. This configuration affects all live widgets using your secure keys.</p>
                            <ul className="list-disc pl-5 space-y-2">
                               <li><b>Primary Color:</b> Sets accent points, icons, and buttons to match your brand.</li>
                               <li><b>Theme Mode:</b> Use <code className="text-white">data-theme="light"</code> for sites with white backgrounds.</li>
                               <li><b>Placement:</b> Ensure the target div ID is <code className="text-white">utsavs-date-widget</code>.</li>
                            </ul>
                         </div>
                      </Card>
                   </div>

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

                   {generatedKey && (
                     <Card className="bg-green-500/10 border-green-500/20 p-8 rounded-3xl space-y-6">
                        <div className="flex items-center gap-3 text-green-500">
                           <ShieldCheck className="w-6 h-6" />
                           <h4 className="font-bold">Secure Widget Key Issued</h4>
                        </div>
                        <p className="text-sm text-[#9AA1C0]">This key is strictly confidential and shown only once. Embed it using the formal configuration snippet.</p>
                        
                        <div className="space-y-3">
                           <Label className="text-[9px] uppercase font-bold text-[#6E7495]">Network Security Key</Label>
                           <div className="flex items-center gap-2 p-4 bg-[#0F1428] rounded-xl font-mono text-sm border border-white/5 break-all text-[#4FD1C5]">
                              {generatedKey}
                              <Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(generatedKey); toast({ title: "Copied to clipboard" }); }} className="shrink-0"><Copy className="w-4 h-4" /></Button>
                           </div>
                        </div>

                        <div className="space-y-3">
                           <Label className="text-[9px] uppercase font-bold text-[#6E7495]">Embed Snippet (Copy-Paste)</Label>
                           <div className="relative group">
                              <pre className="p-5 bg-black rounded-xl border border-white/5 font-mono text-[10px] text-zinc-400 overflow-x-auto leading-relaxed">
{`<div id="utsavs-date-widget"></div>
<script 
  src="https://utsavs.com/api/v1/loader" 
  data-key="${generatedKey}"
  data-country="IN"
  data-color="${customColor}"
></script>`}
                              </pre>
                              <Button size="sm" variant="secondary" onClick={() => { navigator.clipboard.writeText(`<div id="utsavs-date-widget"></div>\n<script src="https://utsavs.com/api/v1/loader" data-key="${generatedKey}" data-country="IN" data-color="${customColor}"></script>`); toast({ title: "Snippet copied" }); }} className="absolute top-4 right-4 h-8 text-[9px] uppercase font-bold">Copy Snippet</Button>
                           </div>
                        </div>
                     </Card>
                   )}

                   {portalRole === 'admin' && (
                       <div className="space-y-4">
                           {widgets?.map((w: any) => (
                             <Card key={w.id} className="bg-[#171D3A] border-white/10 p-6 space-y-6 group text-left">
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                   <div className="space-y-2">
                                      <div className="flex items-center gap-3">
                                         <span className="font-mono text-sm text-[#4FD1C5]">{w.keyPrefix}_****************</span>
                                         <Badge className={cn("text-[9px] uppercase font-bold", w.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>{w.status}</Badge>
                                      </div>
                                      <p className="text-xs text-[#9AA1C0]">Agency: <b>{w.agencyId}</b> · Created: {w.createdAt?.toDate().toLocaleDateString()}</p>
                                   </div>
                                   <div className="flex items-center gap-2">
                                      <Button variant="ghost" size="sm" onClick={() => rotateAgencyWidget(user.uid, w.id)} className="text-[#E8A33D] font-bold text-[9px] uppercase tracking-widest"><RefreshCw className="mr-2 w-3 h-3" /> Rotate</Button>
                                      <Button variant="ghost" size="sm" onClick={() => revokeAgencyWidget(user.uid, w.id)} className="text-red-500 font-bold text-[9px] uppercase tracking-widest"><Ban className="mr-2 w-3 h-3" /> Revoke</Button>
                                   </div>
                                </div>
                                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                   <div className="flex-1 max-w-[200px] space-y-1.5">
                                      <div className="flex justify-between text-[9px] font-bold uppercase text-[#6E7495]">
                                         <span>Usage</span>
                                         <span>8.4k / 10k</span>
                                      </div>
                                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                         <div className="h-full bg-[#E8A33D] rounded-full" style={{ width: '84%' }}></div>
                                      </div>
                                   </div>
                                   <div className="text-right">
                                      <span className="text-[9px] font-bold uppercase text-green-500 flex items-center gap-1.5"><Activity className="w-3 h-3" /> Origin Verified</span>
                                   </div>
                                </div>
                             </Card>
                           ))}
                           <Button onClick={() => handleCreateWidget(assignedAgencyId || "DEMO_AGENCY")} className="w-full h-12 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg">Generate New Key <Plus className="ml-2 w-4 h-4" /></Button>
                       </div>
                   )}
                </div>
              )}

              {/* SERVICE DESK */}
              {activeTab === 'service' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">{portalRole === 'admin' ? "Network Support Queue" : "Service Requests"}</h2>
                        <p className="text-[#9AA1C0]">{portalRole === 'admin' ? "Review and resolve claims across the distribution network." : "Manage claims, refunds, and policy adjustments for your clients."}</p>
                      </div>
                   </div>
                   
                   <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                      <div className="space-y-4">
                         {supportRequests?.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-6 space-y-6 group text-left">
                              <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-3">
                                    <Badge className="bg-[#4FD1C5]/20 text-[#4FD1C5] uppercase text-[9px] font-bold">{req.type}</Badge>
                                    <span className="font-mono text-xs text-white">{req.policyNumber}</span>
                                 </div>
                                 <Badge variant="outline" className={cn(
                                   "text-[9px] uppercase border-white/10",
                                   req.status === 'open' ? "text-yellow-500 border-yellow-500/20" : 
                                   req.status === 'resolved' ? "text-green-500 border-green-500/20" : "text-red-500 border-red-500/20"
                                 )}>{req.status.replace('_', ' ')}</Badge>
                              </div>
                              
                              <div className="space-y-2">
                                 <h4 className="font-bold text-lg text-white">{req.subject}</h4>
                                 <p className="text-sm text-[#9AA1C0] leading-relaxed">{req.message}</p>
                              </div>

                              <div className="pt-6 border-t border-white/5 flex flex-wrap gap-2">
                                 {portalRole === 'admin' && req.status === 'open' && (
                                   <>
                                      <Button size="sm" onClick={() => handleResolveRequest(req.id, 'resolved')} className="h-8 bg-green-600 text-xs font-bold px-4">Approve & Settle</Button>
                                      <Button size="sm" onClick={() => handleResolveRequest(req.id, 'rejected')} className="h-8 bg-red-600 text-xs font-bold px-4">Reject</Button>
                                   </>
                                 )}
                                 <Button size="sm" onClick={() => handleDownloadBundle(req.id)} disabled={isBundling === req.id} variant="secondary" className="h-8 text-xs font-bold px-4">
                                    {isBundling === req.id ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <FileBox className="w-3 h-3 mr-2" />}
                                    Download Case File
                                 </Button>
                              </div>
                           </Card>
                         ))}
                      </div>

                      {portalRole !== 'admin' && (
                        <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28">
                          <h3 className="text-xl font-bold mb-6">New Request</h3>
                          <form onSubmit={handleSubmitService} className="space-y-6">
                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label>
                                <Input placeholder="P-000000" value={servicePolicyId} onChange={e => setServicePolicyId(e.target.value)} required className="bg-[#0F1428] border-white/10" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Request Type</Label>
                                <select 
                                  className="w-full h-10 bg-[#0F1428] border border-white/10 rounded-md px-3 text-sm focus:outline-none focus:border-[#E8A33D] text-white"
                                  value={serviceType}
                                  onChange={e => setServiceType(e.target.value as any)}
                                >
                                  <option value="refund">Refund Request</option>
                                  <option value="claim">Claim Initiation</option>
                                  <option value="amendment">Data Amendment</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Details</Label>
                                <textarea 
                                  className="w-full h-32 bg-[#0F1428] border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-[#E8A33D] text-white"
                                  placeholder="Reason for request..."
                                  value={serviceMessage}
                                  onChange={e => setServiceMessage(e.target.value)}
                                  required
                                />
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-dashed border-white/10 text-center">
                                <Label className="text-[9px] uppercase font-bold text-[#6E7495] cursor-pointer block py-4 hover:text-white transition-colors">
                                  <Plus className="w-4 h-4 mx-auto mb-2" /> Upload Proof (PDF/JPG)
                                </Label>
                            </div>
                            <Button type="submit" disabled={isSubmittingService} className="w-full h-12 bg-[#E8A33D] text-black font-bold h-12 rounded-xl shadow-lg">
                                {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Request"}
                            </Button>
                          </form>
                        </Card>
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
