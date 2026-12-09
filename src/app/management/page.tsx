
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
  Check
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
  createAgencyWidget,
  createAgencyUser,
  createInstitutionalInquiry,
  updateInquiryStatus,
  updateApplicationStatus,
  promoteToAgency
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies' | 'institutional' | 'applications';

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
  const [radarEvents, setRadarEvents] = useState<any[]>([]);

  const [isIssuing, setIsIssuing] = useState(false);
  const [isFetchingQuotes, setIsFetchingQuotes] = useState(false);
  const [availablePlans, setAvailablePlans] = useState<NormalizedPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<NormalizedPlan | null>(null);
  const idempotencyKeyRef = useRef(crypto.randomUUID().replace(/-/g, ''));
  
  const [salesFormData, setSalesFormData] = useState({
    name: "", email: "", mobileNo: "", passport: "", dob: "", age: "25",
    categoryId: "CT_01", startDate: "",
    duration: "15", address: "", city: "", state: "", pincode: "", country: "India",
    nomineeName: "", nomineeRelation: "Spouse", gender: "Male"
  });

  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isResolving, setIsResolving] = useState<string | null>(null);

  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryTitle, setInquiryTitle] = useState("");
  const [inquiryType, setInquiryType] = useState<'student_cohort' | 'corporate_mice' | 'sports_tour' | 'major_event'>('student_cohort');
  const [inquiryManifestFormat, setInquiryManifestFormat] = useState<'csv' | 'json' | 'xls' | 'other'>('csv');
  const [inquiryRowCount, setInquiryRowCount] = useState(1);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  const [approveRates, setApproveRates] = useState<Record<string, string>>({});
  const [editingDomainsId, setEditingDomainsId] = useState<string | null>(null);
  const [newDomain, setNewDomain] = useState("");
  const [isUpdatingDomains, setIsUpdatingDomains] = useState(false);

  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<'agency_owner' | 'agency_staff' | 'admin'>('agency_staff');
  const [newUserAgencyId, setNewUserAgencyId] = useState("");
  const [isCreatingUser, setIsCreatingUser] = useState(false);

  // Application Inbox States
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
  const [appSearchTerm, setAppSearchTerm] = useState("");
  const [appFilterPathway, setAppFilterPathway] = useState("all");
  const [appFilterStatus, setAppFilterStatus] = useState("all");
  const [isUpdatingApp, setIsUpdatingApp] = useState<string | null>(null);
  const [isPromotingApp, setIsPromotingApp] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) email = window.prompt('Please confirm your email:');
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            window.localStorage.removeItem('emailForSignIn');
            toast({ title: "Session Verified", description: "Identity confirmed via secure link." });
          })
          .catch((e) => {
            toast({ title: "Auth Error", description: e.message, variant: "destructive" });
          });
      }
    }
  }, [auth, toast]);

  useEffect(() => {
    setSalesFormData(prev => ({
      ...prev,
      startDate: format(addDays(startOfToday(), 7), "yyyy-MM-dd")
    }));
  }, []);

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

  const runAdmin = async (label: string, fn: (token: string) => Promise<{ success: boolean; error?: string; widgetPublicId?: string; widgetSecret?: string }>) => {
    if (!user) return;
    const res = await fn(await user.getIdToken());
    
    if (res.success && res.widgetSecret) {
      setRevealedSecret(res.widgetSecret);
    }

    toast({ 
      title: res.success ? `${label}: success` : `${label}: failed`, 
      description: res.success ? (res.widgetSecret ? "New secret credential issued. Record it now." : undefined) : res.error, 
      variant: res.success ? undefined : 'destructive' 
    });
  };

  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') {
      return query(base, orderBy("createdAt", "desc"), limit(100));
    }
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

  const financialSummary = useMemo(() => {
    if (!realPolicies) return { total: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    return {
      total,
      volume: issued.length,
      claims: realPolicies.filter((p: any) => p.status === 'claim_filed').length
    };
  }, [realPolicies]);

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
      
      if (res.success && res.data) {
        const normalized = res.data.map((p: any) => ({
          ...p,
          minAge: p.minAge ?? 0,
          maxAge: p.maxAge ?? 100,
          minDays: p.minDays ?? 1,
          maxDays: p.maxDays ?? 365
        }));
        setAvailablePlans(normalized);
        if (normalized.length > 0) setSelectedPlan(normalized[0]);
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
    
    const payload = {
      ...salesFormData,
      planId: selectedPlan.planId,
      premium: selectedPlan.premium,
      insurerId: selectedPlan.insurerId
    };

    try {
      const token = await user.getIdToken();
      const res: any = await issuePolicyAuthenticated(payload, token, idempotencyKeyRef.current);
      
      if (res.success) {
        idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, '');
        toast({ 
          title: "Policy Issued", 
          description: res.warning ? "Policy issued; confirmation pending in ledger." : `Policy Number: ${res.policyNumber}` 
        });
        setActiveTab('portfolio');
      } else {
        if (res.error !== 'INTERNAL_ERROR') {
          idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, '');
        }
        toast({ title: "Issuance Error", description: res.msg || res.error, variant: "destructive" });
      }
    } finally {
      setIsIssuing(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsCreatingUser(true);
    try {
      const token = await user.getIdToken();
      const res = await createAgencyUser(token, {
        email: newUserEmail,
        role: newUserRole,
        agencyId: newUserRole === 'admin' ? null : newUserAgencyId
      });
      if (res.success) {
        toast({ title: "User Created", description: `UID: ${res.uid}` });
        setNewUserEmail("");
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsCreatingUser(false);
    }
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

  const handleResolveRequest = async (requestId: string, status: any) => {
    const note = prompt("Enter resolution notes (required):");
    if (!note || note.length < 5) return alert("A resolution note is required.");
    setIsResolving(requestId);
    const token = await user!.getIdToken();
    const res = await updateSupportRequestStatus(token, requestId, status, note);
    if (res.success) {
      toast({ title: "Request Updated" });
    } else {
      toast({ title: "Error", description: res.error, variant: "destructive" });
    }
    setIsResolving(null);
  };

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingService(true);
    const token = await user!.getIdToken();
    const res = await createSupportRequest(token, {
      policyNumber: servicePolicyId,
      type: serviceType,
      message: serviceMessage
    });
    if (res.success) {
      toast({ title: "Request Created", description: `Reference: ${res.requestId}` });
      setServicePolicyId("");
      setServiceMessage("");
    } else {
      toast({ title: "Error", description: res.error, variant: "destructive" });
    }
    setIsSubmittingService(false);
  };

  const handleCreateInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingInquiry(true);
    const token = await user!.getIdToken();

    const res = await createInstitutionalInquiry(token, { 
      title: inquiryTitle, 
      type: inquiryType, 
      rowCount: inquiryRowCount,
      manifestFormat: inquiryManifestFormat
    });

    if (res.success) {
      toast({ title: "Inquiry Created", description: "Metadata processed." });
      setInquiryTitle("");
      setInquiryRowCount(1);
      setIsInquiryModalOpen(false);
    } else {
      toast({ title: "Error", description: res.error, variant: "destructive" });
    }
    setIsSubmittingInquiry(false);
  };

  const handleUpdateAppStatus = async (appId: string, status: any) => {
    const reason = prompt("Optional reason for status update:");
    setIsUpdatingApp(appId);
    try {
      const token = await user!.getIdToken();
      const res = await updateApplicationStatus(token, appId, status, reason || "");
      if (res.success) {
        toast({ title: "Application Updated" });
      } else {
        toast({ title: "Transition Denied", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsUpdatingApp(null);
    }
  };

  const handlePromoteApp = async (app: any) => {
    const reason = prompt(`Explicit reason for promoting ${app.companyName} to Agency:`);
    if (!reason || reason.length < 5) return alert("A promotion reason (min 5 chars) is required.");
    
    setIsPromotingApp(app.id);
    try {
      const token = await user!.getIdToken();
      const res = await promoteToAgency(token, app.id, reason);
      if (res.success) {
        toast({ 
          title: res.alreadyPromoted ? "Already Promoted" : "Agency Created", 
          description: `Agency ID: ${res.agencyId}. Status: pending_review.` 
        });
      } else {
        toast({ title: "Promotion Failed", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsPromotingApp(null);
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
    if (portalRole === 'admin') {
      return query(base, orderBy("createdAt", "desc"), limit(100));
    }
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: supportRequests } = useCollection(supportQuery);

  const inquiryQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "institutional_inquiries");
    if (portalRole === 'admin') {
      return query(base, orderBy("createdAt", "desc"));
    }
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: inquiries } = useCollection(inquiryQuery);

  const appsQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "partner_applications"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);

  const { data: applications } = useCollection(appsQuery);

  const filteredApps = useMemo(() => {
    if (!applications) return [];
    return applications.filter(app => {
      const term = appSearchTerm.toLowerCase();
      const matchesSearch = app.companyName.toLowerCase().includes(term) || app.businessEmail.toLowerCase().includes(term);
      const matchesPathway = appFilterPathway === 'all' || app.type === appFilterPathway;
      const matchesStatus = appFilterStatus === 'all' || app.status === appFilterStatus;
      return matchesSearch && matchesPathway && matchesStatus;
    });
  }, [applications, appSearchTerm, appFilterPathway, appFilterStatus]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-[#0F1428]"><Loader2 className="animate-spin text-[#E8A33D]" /></div>;

  if (!user) {
    return (
      <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
           <Card className="w-full max-w-md bg-[#171D3A] border-white/10 shadow-2xl rounded-[32px] overflow-hidden text-left">
              <div className="p-10 space-y-8">
                 <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10">
                       <Lock className="w-8 h-8 text-[#E8A33D]" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold">Partner Access</h2>
                    <p className="text-sm text-[#9AA1C0]">Secure login for Utsavs distribution partners.</p>
                 </div>
                 {linkSent ? (
                    <div className="text-center py-6 space-y-6">
                       <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                       <p className="text-sm text-[#9AA1C0]">A secure sign-in link has been sent to <b>{loginEmail}</b>.</p>
                    </div>
                 ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setIsSendingLink(true); sendSignInLinkToEmail(auth, loginEmail, { url: window.location.href, handleCodeInApp: true }).then(() => { window.localStorage.setItem('emailForSignIn', loginEmail); setIsLinkSent(true); }).catch(err => toast({ title: "Error", description: err.message, variant: "destructive" })).finally(() => setIsSendingLink(false)); }} className="space-y-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Professional Email</Label>
                          <Input type="email" placeholder="name@agency.com" required value={loginEmail} onChange={e => setLoginEmail(e.currentTarget.value)} className="h-14 bg-[#0F1428] border-white/10 focus:ring-0 rounded-xl" />
                       </div>
                       <Button type="submit" disabled={isSendingLink} className="w-full h-14 bg-[#E8A33D] text-black font-bold rounded-xl transition-all">
                          {isSendingLink ? <Loader2 className="animate-spin" /> : "Send Access Link"}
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
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col relative">
      <Header />

      {revealedSecret && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
           <Card className="w-full max-w-lg bg-[#1E2650] border-gold border-2 shadow-2xl rounded-[32px] overflow-hidden text-left relative">
              <div className="p-10 space-y-8">
                 <div className="space-y-4">
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold border border-gold/20">
                       <Key className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white">Secure API Secret</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">
                       This secret will be shown <b>only once</b>. It is required for backend-to-backend API authentication. Store it securely.
                    </p>
                 </div>

                 <div className="bg-[#0F1428] border border-white/10 p-6 rounded-2xl relative group">
                    <p className="text-[9px] font-bold text-[#6E7495] uppercase tracking-widest mb-3">Widget Secret (Private)</p>
                    <code className="text-lg font-mono text-white break-all block pr-12">{revealedSecret}</code>
                    <button 
                      onClick={() => { navigator.clipboard.writeText(revealedSecret!); toast({ title: "Copied to clipboard" }); }}
                      className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-white/5 rounded-lg text-gold transition-all"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                 </div>

                 <Button onClick={() => setRevealedSecret(null)} className="w-full h-14 bg-gold text-black font-bold uppercase tracking-widest text-xs rounded-xl">
                    I have saved the secret
                 </Button>
              </div>
           </Card>
        </div>
      )}

      {isInquiryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-700">
           <Card className="w-full max-w-lg bg-[#171D3A] border-white/10 shadow-3xl rounded-[32px] overflow-hidden text-left relative">
              <button onClick={() => setIsInquiryModalOpen(false)} className="absolute top-6 right-6 p-2 text-[#6E7495] hover:text-white transition-colors"><X className="w-5 h-5" /></button>
              <form onSubmit={handleCreateInquiry} className="p-10 space-y-8">
                 <div className="space-y-4">
                    <div className="w-14 h-14 bg-[#4FD1C5]/10 rounded-2xl flex items-center justify-center text-[#4FD1C5] border border-[#4FD1C5]/20">
                       <Building2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white">Institutional Inquiry</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Submit bulk group metadata for internal review.</p>
                 </div>

                 <div className="space-y-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Inquiry Title</Label>
                       <Input value={inquiryTitle} onChange={e => setInquiryTitle(e.currentTarget.value)} required placeholder="e.g. Student Cohort - London Fall 2026" className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Inquiry Type</Label>
                          <select value={inquiryType} onChange={e => setInquiryType(e.currentTarget.value as any)} className="w-full h-12 bg-[#0F1428] border border-white/10 rounded-xl px-3 text-sm text-white">
                             <option value="student_cohort">Student Cohort</option>
                             <option value="corporate_mice">Corporate / MICE</option>
                             <option value="sports_tour">Sports Tour</option>
                             <option value="major_event">Major Event</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Manifest Format</Label>
                          <select value={inquiryManifestFormat} onChange={e => setInquiryManifestFormat(e.currentTarget.value as any)} className="w-full h-12 bg-[#0F1428] border border-white/10 rounded-xl px-3 text-sm text-white">
                             <option value="csv">CSV Spreadsheet</option>
                             <option value="xls">Excel (XLSX)</option>
                             <option value="json">JSON Feed</option>
                             <option value="other">Other / Custom</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Number of Travellers</Label>
                       <Input type="number" value={inquiryRowCount} onChange={e => setInquiryRowCount(Number(e.currentTarget.value))} min={1} max={100000} required className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
                    </div>
                 </div>

                 <Button type="submit" disabled={isSubmittingInquiry} className="w-full h-14 bg-[#4FD1C5] text-[#0F1428] font-bold text-sm uppercase tracking-widest shadow-xl rounded-xl">
                    {isSubmittingInquiry ? <Loader2 className="animate-spin" /> : "Submit Enquiry"}
                 </Button>
              </form>
           </Card>
        </div>
      )}

      <main className="flex-1 py-12">
        <div className="container mx-auto px-6 max-w-7xl space-y-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#4FD1C5]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#4FD1C5]">{portalRole?.toUpperCase() || 'AGENT'} Command Center</span>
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
                 { id: 'radar', label: 'Operational Radar', icon: Activity },
                 { id: 'applications', label: 'Partnership Inbox', icon: Mail, hidden: portalRole !== 'admin' },
                 { id: 'institutional', label: 'Institutional Desk', icon: Building2 },
                 { id: 'performance', label: 'Financial Performance', icon: BarChart3 },
                 { id: 'portfolio', label: 'Policy Ledger', icon: FileText },
                 { id: 'sales', label: 'Manual Sales Desk', icon: DollarSign },
                 { id: 'service', label: 'Service Desk', icon: LifeBuoy },
                 { id: 'agencies', label: 'Distribution Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Widget Governance', icon: Key, hidden: portalRole !== 'admin' },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:text-white")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-8 text-left">
              {activeTab === 'radar' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                   {!portalRole?.includes('admin') && (
                     <Card className="bg-[#1E2650] border-gold/20 border p-8 space-y-6">
                        <div className="flex items-center gap-3 text-gold">
                           <Zap className="w-5 h-5 fill-current" />
                           <h3 className="text-xl font-bold font-headline">Partner Readiness Guide</h3>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                           {[
                             { step: "01", t: "Authorize Domains", d: "Ensure your website URLs are listed in the 'Agencies' settings to prevent CORS blocks." },
                             { step: "02", t: "Issue API Keys", d: "Generate your Public ID and Secret in the 'Widgets' tab for authentication." },
                             { step: "03", t: "Deploy Snippet", d: "Copy the embed code from our documentation to go live instantly." }
                           ].map(item => (
                             <div key={item.step} className="space-y-2 border-l border-white/10 pl-4">
                                <span className="text-[10px] font-mono font-bold text-[#6E7495]">{item.step}</span>
                                <h4 className="font-bold text-sm text-white">{item.t}</h4>
                                <p className="text-xs text-[#9AA1C0] leading-relaxed">{item.d}</p>
                             </div>
                           ))}
                        </div>
                     </Card>
                   )}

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

              {activeTab === 'applications' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Partnership Inbox</h2>
                        <p className="text-[#9AA1C0]">Review and qualify incoming partner applications.</p>
                      </div>
                      <div className="flex flex-wrap gap-4 bg-[#171D3A] p-4 rounded-2xl border border-white/5">
                         <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6E7495]" />
                            <select value={appFilterPathway} onChange={e => setAppFilterPathway(e.target.value)} className="bg-[#0F1428] border-white/10 text-white pl-9 pr-8 h-10 rounded-xl text-xs font-bold uppercase tracking-widest">
                               <option value="all">All Pathways</option>
                               <option value="api">API Developer</option>
                               <option value="widget">Widget Partner</option>
                               <option value="institutional">Institutional</option>
                            </select>
                         </div>
                         <div className="relative">
                            <select value={appFilterStatus} onChange={e => setAppFilterStatus(e.target.value)} className="bg-[#0F1428] border-white/10 text-white px-4 h-10 rounded-xl text-xs font-bold uppercase tracking-widest">
                               <option value="all">All Statuses</option>
                               <option value="pending_verification">Verification Pending</option>
                               <option value="pending_review">Review Pending</option>
                               <option value="qualified">Qualified</option>
                               <option value="promoted">Promoted</option>
                               <option value="rejected">Rejected</option>
                            </select>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-4">
                      {filteredApps.length > 0 ? filteredApps.map((app) => (
                        <Card key={app.id} className={cn("bg-[#171D3A] border-white/5 transition-all overflow-hidden", expandedAppId === app.id ? "ring-1 ring-gold/40 border-gold/20" : "hover:border-white/20")}>
                           <div className="p-6">
                              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                                 <div className="flex-1 space-y-3">
                                    <div className="flex items-center gap-3">
                                       <Badge variant="outline" className={cn("text-[9px] uppercase tracking-widest", 
                                          app.type === 'api' ? "text-[#4FD1C5] border-[#4FD1C5]/20" : 
                                          app.type === 'institutional' ? "text-purple-400 border-purple-400/20" : 
                                          "text-gold border-gold/20"
                                       )}>{app.type.toUpperCase()}</Badge>
                                       <span className={cn("text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-widest", 
                                          app.status === 'qualified' ? "bg-green-500/10 text-green-500" :
                                          app.status === 'promoted' ? "bg-[#4FD1C5]/10 text-[#4FD1C5]" :
                                          app.status === 'rejected' ? "bg-red-500/10 text-red-500" :
                                          "bg-white/5 text-[#9AA1C0]"
                                       )}>{app.status.replace('_', ' ')}</span>
                                       {app.duplicateOfId && <Badge variant="destructive" className="text-[8px] uppercase h-5"><AlertTriangle className="w-2.5 h-2.5 mr-1" /> Duplicate</Badge>}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{app.companyName}</h3>
                                    <div className="flex flex-wrap items-center gap-6 text-[11px] text-[#9AA1C0] font-bold uppercase tracking-widest">
                                       <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {app.contactName}</span>
                                       <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {app.businessEmail}</span>
                                       <span className="flex items-center gap-2 text-[#4FD1C5]"><div className={cn("w-1.5 h-1.5 rounded-full", app.emailVerified ? "bg-green-500" : "bg-red-500")} /> {app.emailVerified ? "Verified" : "Unverified"}</span>
                                    </div>
                                 </div>
                                 <div className="flex items-center gap-3 pt-2">
                                    <Button variant="ghost" onClick={() => setExpandedAppId(expandedAppId === app.id ? null : app.id)} className="text-[10px] font-bold uppercase tracking-widest h-10 px-4">
                                       {expandedAppId === app.id ? "Hide Details" : "Review App"}
                                    </Button>
                                    {app.status === 'qualified' && app.emailVerified ? (
                                      <Button 
                                        onClick={() => handlePromoteApp(app)} 
                                        disabled={isPromotingApp === app.id}
                                        className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] h-10 px-6 rounded-xl uppercase tracking-widest"
                                      >
                                         {isPromotingApp === app.id ? <Loader2 className="animate-spin w-3 h-3 mr-2" /> : <TrendingUp className="w-3 h-3 mr-2" />}
                                         Promote to Agency
                                      </Button>
                                    ) : app.status === 'promoted' ? (
                                      <div className="flex flex-col items-end">
                                         <span className="text-[9px] font-bold text-[#4FD1C5] uppercase mb-1">PROMOTED</span>
                                         <span className="text-[8px] font-mono text-[#6E7495]">{app.promotedAgencyId}</span>
                                      </div>
                                    ) : (
                                      <Button onClick={() => handleUpdateAppStatus(app.id, 'qualified')} disabled={app.status === 'qualified' || !app.emailVerified} className="bg-white/5 text-white border border-white/10 font-bold text-[10px] h-10 px-6 rounded-xl uppercase tracking-widest">Mark Qualified</Button>
                                    )}
                                 </div>
                              </div>

                              {expandedAppId === app.id && (
                                <div className="mt-8 pt-8 border-t border-white/5 space-y-10 animate-in fade-in slide-in-from-top-4">
                                   <div className="grid md:grid-cols-2 gap-12">
                                      <div className="space-y-6">
                                         <div className="space-y-2">
                                            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">Intended Use Case</p>
                                            <p className="text-sm text-white/90 leading-relaxed italic">"{app.useCase || 'No details provided'}"</p>
                                         </div>
                                         <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-1">
                                               <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">Est. Volume</p>
                                               <p className="text-xl font-bold">{app.estimatedVolume ? app.estimatedVolume.toLocaleString() : '—'}</p>
                                            </div>
                                            <div className="space-y-1">
                                               <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">Website</p>
                                               <a href={app.website} target="_blank" rel="noopener noreferrer" className="text-sm text-[#4FD1C5] hover:underline flex items-center gap-2">{app.website} <ExternalLink className="w-3 h-3" /></a>
                                            </div>
                                         </div>
                                      </div>
                                      <div className="space-y-6">
                                         <div className="space-y-2">
                                            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6E7495]">Audit History</p>
                                            <div className="space-y-3">
                                               {app.statusHistory?.map((h: any, idx: number) => (
                                                 <div key={idx} className="flex gap-4 items-start">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-white/10 mt-1.5" />
                                                    <div>
                                                       <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">{h.status.replace('_', ' ')}</p>
                                                       <p className="text-[9px] text-[#6E7495]">{format(h.timestamp?.toDate() || new Date(), 'dd MMM yyyy, HH:mm')}</p>
                                                       {h.reason && <p className="text-[10px] text-[#9AA1C0] mt-1 leading-relaxed italic">"{h.reason}"</p>}
                                                    </div>
                                                 </div>
                                               ))}
                                            </div>
                                         </div>
                                      </div>
                                   </div>
                                   
                                   <div className="pt-8 border-t border-white/5 flex flex-wrap gap-4">
                                      <Button variant="outline" size="sm" onClick={() => handleUpdateAppStatus(app.id, 'contacted')} className="text-[9px] uppercase font-bold h-9">Contacted</Button>
                                      <Button variant="outline" size="sm" onClick={() => handleUpdateAppStatus(app.id, 'more_information_required')} className="text-[9px] uppercase font-bold h-9">Request Info</Button>
                                      <Button variant="ghost" size="sm" onClick={() => handleUpdateAppStatus(app.id, 'rejected')} className="text-[9px] uppercase font-bold h-9 text-red-400">Reject App</Button>
                                   </div>
                                </div>
                              )}
                           </div>
                        </Card>
                      )) : (
                        <div className="py-32 text-center border-2 border-dashed border-white/10 rounded-[40px] opacity-40">
                           <Mail className="w-12 h-12 mx-auto mb-4" />
                           <p className="text-sm font-medium">Your application inbox is empty.</p>
                        </div>
                      )}
                   </div>
                </div>
              )}

              {activeTab === 'widgets' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Widget Governance</h2>
                      <p className="text-[#9AA1C0]">Issue and manage partner credentials and domain authorization.</p>
                   </div>

                   <div className="space-y-4">
                      {widgets && widgets.map((w: any) => (
                        <Card key={w.id} className="bg-[#171D3A] border-white/10 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                           <div className="space-y-1">
                              <div className="flex items-center gap-3">
                                 <span className="text-[10px] font-mono text-gold font-bold">ID: {w.keyPrefix}</span>
                                 <Badge variant="outline" className={cn("text-[9px] uppercase", w.status === 'active' ? "text-green-400" : "text-red-400")}>{w.status}</Badge>
                              </div>
                              <p className="text-sm text-[#9AA1C0] font-medium">Agency: {allAgencies?.find((a: any) => a.id === w.agencyId)?.name || w.agencyId}</p>
                           </div>
                           <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm" onClick={() => runAdmin('Rotate Secret', token => rotateAgencyWidget(token, w.id))} className="text-[9px] uppercase h-8 rounded-lg">Rotate</Button>
                              <Button variant="ghost" size="sm" onClick={() => runAdmin('Revoke Key', token => revokeAgencyWidget(token, w.id))} className="text-[9px] uppercase text-red-400 h-8 rounded-lg">Revoke</Button>
                           </div>
                        </Card>
                      ))}
                      <Button onClick={() => {
                        const aId = prompt("Enter Agency ID:");
                        if (aId) runAdmin('Create Widget', token => createAgencyWidget(token, aId));
                      }} className="bg-gold text-black font-bold h-12 px-8 rounded-xl uppercase text-[10px] tracking-widest">
                         <Plus className="w-4 h-4 mr-2" /> New Widget Key
                      </Button>
                   </div>
                </div>
              )}

              {activeTab === 'service' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Service Desk</h2>
                      <p className="text-[#9AA1C0]">Manage refunds, claims, and policy amendments.</p>
                   </div>
                   
                   {!portalRole?.includes('admin') && (
                     <Card className="bg-[#171D3A] border-white/10 p-8">
                        <form onSubmit={handleCreateRequest} className="space-y-8">
                           <div className="grid md:grid-cols-2 gap-8">
                              <div className="space-y-2">
                                 <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label>
                                 <Input value={servicePolicyId} onChange={e => setServicePolicyId(e.currentTarget.value)} required placeholder="e.g. POL-123456" className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
                              </div>
                              <div className="space-y-2">
                                 <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Request Type</Label>
                                 <select value={serviceType} onChange={e => setServiceType(e.target.value as any)} className="w-full h-12 bg-[#0F1428] border border-white/10 rounded-xl px-3 text-sm text-white">
                                    <option value="refund">Refund Request</option>
                                    <option value="claim">Insurance Claim</option>
                                    <option value="amendment">Policy Amendment</option>
                                 </select>
                              </div>
                           </div>
                           <div className="space-y-2">
                              <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Details</Label>
                              <textarea value={serviceMessage} onChange={e => setServiceMessage(e.target.value)} required rows={3} className="w-full bg-[#0F1428] border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none" />
                           </div>
                           <Button type="submit" disabled={isSubmittingService} className="bg-gold text-black font-bold h-12 px-10 rounded-xl uppercase text-[10px]">
                              {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Support Request"}
                           </Button>
                        </form>
                     </Card>
                   )}

                   <div className="space-y-4">
                      {supportRequests && supportRequests.length > 0 ? supportRequests.map((req: any) => (
                        <Card key={req.id} className="bg-[#171D3A] border-white/5 p-6 flex flex-col md:flex-row justify-between gap-6">
                           <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                 <Badge variant="outline" className={cn("text-[9px] uppercase", req.status === 'open' ? "text-yellow-500" : "text-green-500")}>{req.status}</Badge>
                                 <span className="text-[10px] font-mono text-gold font-bold">Policy: {req.policyNumber}</span>
                              </div>
                              <h3 className="text-xl font-bold text-white">{req.type.toUpperCase()} Request</h3>
                              <p className="text-sm text-[#9AA1C0] leading-relaxed max-w-2xl">"{req.message}"</p>
                           </div>
                           {portalRole === 'admin' && req.status === 'open' && (
                             <div className="flex items-center gap-2">
                                <Button size="sm" onClick={() => handleResolveRequest(req.id, 'resolved')} variant="outline" className="text-[9px] uppercase h-8">Resolve</Button>
                             </div>
                           )}
                        </Card>
                      )) : (
                        <div className="py-20 text-center opacity-40"><LifeBuoy className="w-10 h-10 mx-auto mb-4" /><p className="text-sm">No support history.</p></div>
                      )}
                   </div>
                </div>
              )}

              {activeTab === 'institutional' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex justify-between items-center">
                      <div className="space-y-2">
                         <h2 className="text-3xl font-serif font-bold">Institutional Desk</h2>
                         <p className="text-[#9AA1C0]">Manage bulk group protection and institutional manifests.</p>
                      </div>
                      <Button onClick={() => setIsInquiryModalOpen(true)} className="bg-[#4FD1C5] text-[#0F1428] font-bold h-12 px-8 rounded-xl uppercase text-[10px]">
                         <Plus className="w-4 h-4 mr-2" /> New Inquiry
                      </Button>
                   </div>

                   <div className="grid gap-4">
                      {inquiries && inquiries.length > 0 ? inquiries.map((inq: any) => (
                        <Card key={inq.id} className="bg-[#171D3A] border-white/5 p-8 flex flex-col md:flex-row justify-between items-center gap-8 group">
                           <div className="flex-1 space-y-4 text-left">
                              <div className="flex items-center gap-3">
                                 <Badge variant="outline" className="text-[9px] uppercase border-[#4FD1C5]/20 text-[#4FD1C5] tracking-widest">{inq.type.replace('_', ' ')}</Badge>
                                 <span className="text-[10px] font-mono text-[#6E7495] font-bold uppercase">{inq.manifestFormat} Manifest</span>
                              </div>
                              <h3 className="text-2xl font-bold text-white">{inq.title}</h3>
                              <div className="flex items-center gap-6 text-[11px] text-[#9AA1C0] font-bold uppercase tracking-widest">
                                 <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {inq.rowCount} Travellers</span>
                                 <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Received {format(inq.createdAt.toDate(), 'dd MMM')}</span>
                              </div>
                           </div>
                           <div className="shrink-0 flex items-center gap-4">
                              <div className="text-right space-y-1">
                                 <p className="text-[9px] font-bold text-[#6E7495] uppercase">Status</p>
                                 <Badge variant="secondary" className="bg-[#0F1428] text-white px-3 py-1 uppercase text-[10px]">{inq.status}</Badge>
                              </div>
                              {portalRole === 'admin' && inq.status === 'pending' && (
                                <Button onClick={() => updateInquiryStatus(user!.getIdToken(), inq.id, 'reviewing')} className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] h-10 px-6 rounded-lg">Update Status</Button>
                              )}
                           </div>
                        </Card>
                      )) : (
                        <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-[40px] bg-white/[0.01] opacity-40">
                           <Building2 className="w-12 h-12 mx-auto mb-4" />
                           <p className="text-sm font-medium">No active institutional inquiries.</p>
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
