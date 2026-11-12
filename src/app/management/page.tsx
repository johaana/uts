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
  FileSpreadsheet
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
  updateInquiryStatus
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies' | 'institutional';

/**
 * @fileOverview Utsavs Management & Admin Portal
 * 
 * Logic:
 * 1. Passwordless sign-in via Email Link.
 * 2. Role-based visibility (Admin vs Agency).
 * 3. Idempotency-aware sales desk for manual issuance.
 * 4. PII-compliant Institutional Desk enquiry portal.
 */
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

  // Widget Security
  const [revealedSecret, setRevealedSecret] = useState<string | null>(null);

  // Radar States
  const [radarEvents, setRadarEvents] = useState<any[]>([]);

  // Sales & Idempotency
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

  const [expandedPolicyId, setExpandedPolicyId] = useState<string | null>(null);

  // Service Desk
  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isResolving, setIsResolving] = useState<string | null>(null);

  // Institutional Desk (Enquiry-only)
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryTitle, setInquiryTitle] = useState("");
  const [inquiryType, setInquiryType] = useState<'student_cohort' | 'corporate_mice' | 'sports_tour' | 'major_event'>('student_cohort');
  const [inquiryManifestFormat, setInquiryManifestFormat] = useState<'csv' | 'json' | 'xls' | 'other'>('csv');
  const [inquiryRowCount, setInquiryRowCount] = useState(1);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  // Network & Admin
  const [approveRates, setApproveRates] = useState<Record<string, string>>({});
  const [editingDomainsId, setEditingDomainsId] = useState<string | null>(null);
  const [newDomain, setNewDomain] = useState("");
  const [isUpdatingDomains, setIsUpdatingDomains] = useState(false);

  // Admin User Creation
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<'agency_owner' | 'agency_staff' | 'admin'>('agency_staff');
  const [newUserAgencyId, setNewUserAgencyId] = useState("");
  const [isCreatingUser, setIsCreatingUser] = useState(false);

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
    // Correctly initialize date input after hydration to avoid SSR mismatch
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
      
      // Secured Internal Fetch
      const res = await fetch('/api/v1/intelligence/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setVCount(verifiedCountryCount(data.rules));
        setAllRules(data.rules);
        
        // Filter events for the "Radar" view (next 30 days)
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
    
    // Check if a secret was issued for one-time display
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
        // Ensure every plan has the correct fields for the UI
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
        // SUCCESS: rotate key for next potential sale
        idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, '');
        toast({ 
          title: "Policy Issued", 
          description: res.warning ? "Policy issued; confirmation pending in ledger." : `Policy Number: ${res.policyNumber}` 
        });
        setActiveTab('portfolio');
      } else {
        // FAIL: only rotate if it's a definite client error, otherwise keep for retry if it's a network issue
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
      toast({ title: "Inquiry Created", description: "Metadata processed. An internal desk agent will coordinate the secure transfer of your manifest." });
      setInquiryTitle("");
      setInquiryRowCount(1);
      setIsInquiryModalOpen(false);
    } else {
      toast({ title: "Error", description: res.error, variant: "destructive" });
    }
    setIsSubmittingInquiry(false);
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

  const partnerApplicationsQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "partner_applications"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);

  const { data: applications } = useCollection(partnerApplicationsQuery);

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

      {/* ONE-TIME SECRET MODAL */}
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

      {/* INSTITUTIONAL INQUIRY MODAL */}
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
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Submit bulk group metadata for internal review. Do not upload PII yet.</p>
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
                 { id: 'institutional', label: 'Institutional Desk', icon: Building2 },
                 { id: 'performance', label: 'Financial Performance', icon: BarChart3 },
                 { id: 'portfolio', label: 'Policy Ledger', icon: FileText },
                 { id: 'sales', label: 'Manual Sales Desk', icon: DollarSign },
                 { id: 'service', label: 'Service Desk', icon: LifeBuoy },
                 { id: 'agencies', label: 'Distribution Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Widget Config', icon: Palette, hidden: portalRole === 'agency_staff' },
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
                           <p className="text-sm">No high-impact signals detected in the immediate window.</p>
                        </div>
                      )}
                   </div>
                </div>
              )}

              {activeTab === 'institutional' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Institutional Desk</h2>
                        <p className="text-[#9AA1C0]">Manage bulk manifests for student cohorts and major travel groups.</p>
                      </div>
                      <Button onClick={() => setIsInquiryModalOpen(true)} className="bg-[#4FD1C5] text-[#0F1428] font-bold rounded-xl h-12 px-8 uppercase text-[10px] tracking-widest">
                         <Plus className="w-4 h-4 mr-2" /> New Inquiry
                      </Button>
                   </div>

                   <div className="space-y-4">
                      {inquiries && inquiries.length > 0 ? inquiries.map((inq: any) => (
                        <Card key={inq.id} className="bg-[#171D3A] border-white/10 p-6 hover:bg-white/[0.02] transition-all">
                           <div className="flex flex-col md:flex-row justify-between gap-6">
                              <div className="space-y-4">
                                 <div className="flex items-center gap-3">
                                    <Badge variant="outline" className={cn(
                                       "text-[9px] uppercase tracking-widest",
                                       inq.status === 'pending' ? "text-yellow-500 border-yellow-500/20" : "text-green-500 border-green-500/20"
                                    )}>{inq.status}</Badge>
                                    <span className="text-[10px] font-mono text-[#6E7495] font-bold">ID: {inq.id}</span>
                                 </div>
                                 <h3 className="text-xl font-bold text-white">{inq.title}</h3>
                                 <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase text-[#6E7495] tracking-widest">
                                    <span className="flex items-center gap-2"><Users className="w-3 h-3" /> {inq.rowCount} Travellers</span>
                                    <span className="flex items-center gap-2"><FileSpreadsheet className="w-3 h-3" /> {inq.manifestFormat.toUpperCase()} Manifest</span>
                                    <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> Submitted {new Date(inq.createdAt?.seconds * 1000).toLocaleDateString()}</span>
                                 </div>
                              </div>
                              {portalRole === 'admin' && inq.status === 'pending' && (
                                <div className="flex items-center gap-2">
                                   <Button size="sm" onClick={() => runAdmin(`Inquiry ${inq.id}`, token => updateInquiryStatus(token, inq.id, 'reviewing'))} variant="outline" className="text-[9px] border-white/10 h-8 rounded-lg uppercase tracking-widest">Mark Reviewing</Button>
                                </div>
                              )}
                           </div>
                        </Card>
                      )) : (
                        <div className="p-20 border-2 border-dashed border-white/5 rounded-[40px] text-center space-y-4 opacity-40">
                           <FileUp className="w-10 h-10 mx-auto" />
                           <p className="text-sm">Submit your first institutional manifest metadata to begin the assessment.</p>
                        </div>
                      )}
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Partner Network</h2>
                      <p className="text-[#9AA1C0]">Manage distributions, applications, and commission tiers.</p>
                   </div>
                   
                   {applications && applications.length > 0 && (
                     <div className="space-y-6">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Awaiting Approval ({applications.length})</h3>
                        <div className="grid gap-4">
                           {applications.map((app: any) => (
                             <Card key={app.id} className="bg-[#171D3A] border-gold/20 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div className="space-y-1">
                                   <p className="text-xl font-bold text-white">{app.name}</p>
                                   <p className="text-sm text-[#9AA1C0]">{app.email} · {app.website || 'No website provided'}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                   <div className="flex items-center gap-2 bg-[#0F1428] rounded-xl px-3 h-12 border border-white/10">
                                      <span className="text-[10px] font-bold text-[#6E7495] uppercase">Rate:</span>
                                      <input 
                                        type="number" 
                                        placeholder="0.10" 
                                        step="0.01" 
                                        className="w-16 bg-transparent text-sm font-bold text-white focus:outline-none"
                                        value={approveRates[app.id] || "0.10"}
                                        onChange={e => setApproveRates({...approveRates, [app.id]: e.target.value})}
                                      />
                                   </div>
                                   <Button onClick={() => runAdmin(`Approval: ${app.name}`, token => approveAgency(token, app.id, Number(approveRates[app.id] || 0.10)))} className="bg-gold text-black font-bold h-12 px-6 rounded-xl uppercase text-[10px] tracking-widest">Approve Partner</Button>
                                </div>
                             </Card>
                           ))}
                        </div>
                     </div>
                   )}

                   <div className="space-y-6">
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#6E7495]">Active Agencies</h3>
                      <div className="grid gap-4">
                         {allAgencies && allAgencies.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/5 p-8 space-y-8">
                              <div className="flex flex-col md:flex-row justify-between gap-6 items-start">
                                 <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                       <h4 className="text-2xl font-bold text-white">{agency.name}</h4>
                                       <Badge className={cn("text-[9px] uppercase tracking-widest", agency.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>{agency.status}</Badge>
                                    </div>
                                    <p className="text-sm text-[#9AA1C0]">{agency.contactEmail} · Tier: {(agency.commissionRate * 100).toFixed(0)}% Rev-Share</p>
                                 </div>
                                 <div className="flex items-center gap-3">
                                    <Button variant="ghost" onClick={() => setEditingDomainsId(editingDomainsId === agency.id ? null : agency.id)} className="h-10 text-[9px] uppercase font-bold tracking-widest text-[#6E7495]"><Globe className="w-3.5 h-3.5 mr-2" /> Domains</Button>
                                    <Button variant="ghost" onClick={() => runAdmin(`Suspension: ${agency.name}`, token => suspendAgency(token, agency.id))} className="h-10 text-[9px] uppercase font-bold tracking-widest text-red-400"><Ban className="w-3.5 h-3.5 mr-2" /> Suspend</Button>
                                 </div>
                              </div>

                              {editingDomainsId === agency.id && (
                                <div className="space-y-6 pt-6 border-t border-white/5 animate-in slide-in-from-top-4">
                                   <div className="space-y-2">
                                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">Allowed Hostnames (CORS)</p>
                                      <div className="flex flex-wrap gap-2">
                                         {agency.allowedDomains?.map((d: string) => (
                                           <Badge key={d} variant="secondary" className="bg-[#0F1428] text-white px-3 py-1 flex items-center gap-2 group border-white/10">
                                              {d}
                                              <button onClick={() => handleRemoveDomain(agency, d)} className="text-[#6E7495] hover:text-red-400 transition-colors"><X className="w-3 h-3" /></button>
                                           </Badge>
                                         )) || <p className="text-xs text-[#6E7495] italic">No domains configured. Widget will not load externally.</p>}
                                      </div>
                                   </div>
                                   <div className="flex gap-3">
                                      <Input value={newDomain} onChange={e => setNewDomain(e.target.value)} placeholder="e.g. travel-site.com" className="bg-[#0F1428] border-white/10 h-10 rounded-lg text-sm" />
                                      <Button onClick={() => handleAddDomain(agency)} disabled={isUpdatingDomains} className="bg-white text-black font-bold h-10 px-6 rounded-lg uppercase text-[10px]">
                                         {isUpdatingDomains ? <Loader2 className="animate-spin" /> : "Add Host"}
                                      </Button>
                                   </div>
                                </div>
                              )}
                           </Card>
                         ))}
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'performance' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Financial Performance</h2>
                      <p className="text-[#9AA1C0]">Real-time volume and revenue metrics from the Asego ledger.</p>
                   </div>
                   <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { label: "GTV Volume", value: `₹${financialSummary.total.toLocaleString()}`, icon: DollarSign, trend: "+12%" },
                        { label: "Policies Issued", value: financialSummary.volume, icon: FileText, trend: "+5%" },
                        { label: "Claims Rate", value: `${((financialSummary.claims / (financialSummary.volume || 1)) * 100).toFixed(1)}%`, icon: AlertCircle, trend: "0%" }
                      ].map((stat, i) => (
                        <Card key={i} className="bg-[#171D3A] border-white/10 p-8 space-y-4">
                           <div className="flex justify-between items-center">
                              <stat.icon className="w-6 h-6 text-[#E8A33D]" />
                              <Badge className="bg-green-500/10 text-green-500 border-none text-[10px]">{stat.trend}</Badge>
                           </div>
                           <div className="space-y-1">
                              <p className="text-4xl font-serif font-bold text-white">{stat.value}</p>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">{stat.label}</p>
                           </div>
                        </Card>
                      ))}
                   </div>
                </div>
              )}

              {/* SERVICE DESK VIEW */}
              {activeTab === 'service' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Service Desk</h2>
                        <p className="text-[#9AA1C0]">Manage refunds, claims, and policy amendments.</p>
                      </div>
                   </div>
                   
                   {!portalRole?.includes('admin') && (
                     <Card className="bg-[#171D3A] border-white/10 p-8">
                        <form onSubmit={handleCreateRequest} className="space-y-8">
                           <div className="grid md:grid-cols-2 gap-8">
                              <div className="space-y-2">
                                 <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label>
                                 <Input value={servicePolicyId} onChange={e => setServicePolicyId(e.target.value)} required placeholder="e.g. POL-123456" className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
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
                              <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Message / Details</Label>
                              <textarea value={serviceMessage} onChange={e => setServiceMessage(e.target.value)} required rows={4} className="w-full bg-[#0F1428] border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none" placeholder="Provide context for the support team..." />
                           </div>
                           <Button type="submit" disabled={isSubmittingService} className="bg-gold text-black font-bold h-12 px-10 rounded-xl uppercase text-[10px] tracking-widest shadow-xl">
                              {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Support Request"}
                           </Button>
                        </form>
                     </Card>
                   )}

                   <div className="space-y-4">
                      {supportRequests && supportRequests.length > 0 ? supportRequests.map((req: any) => (
                        <Card key={req.id} className="bg-[#171D3A] border-white/5 p-6 hover:bg-white/[0.02] transition-all">
                           <div className="flex flex-col md:flex-row justify-between gap-6">
                              <div className="space-y-4">
                                 <div className="flex items-center gap-3">
                                    <Badge variant="outline" className={cn(
                                       "text-[9px] uppercase tracking-widest",
                                       req.status === 'open' ? "text-yellow-500 border-yellow-500/20" : 
                                       req.status === 'resolved' ? "text-green-500 border-green-500/20" : "text-blue-500 border-blue-500/20"
                                    )}>{req.status}</Badge>
                                    <span className="text-[10px] font-mono text-[#6E7495] font-bold">ID: {req.id}</span>
                                    <span className="text-[10px] font-mono text-gold font-bold">Policy: {req.policyNumber}</span>
                                 </div>
                                 <h3 className="text-xl font-bold text-white">{req.subject}</h3>
                                 <p className="text-sm text-[#9AA1C0] leading-relaxed max-w-2xl">"{req.message}"</p>
                              </div>
                              {portalRole === 'admin' && req.status === 'open' && (
                                <div className="flex items-center gap-2">
                                   <Button size="sm" onClick={() => handleResolveRequest(req.id, 'resolved')} variant="outline" className="text-[9px] border-white/10 h-8 rounded-lg uppercase tracking-widest">Resolve</Button>
                                   <Button size="sm" onClick={() => handleResolveRequest(req.id, 'rejected')} variant="ghost" className="text-[9px] h-8 rounded-lg uppercase tracking-widest text-red-400">Reject</Button>
                                </div>
                              )}
                           </div>
                        </Card>
                      )) : (
                        <div className="py-20 text-center opacity-40">
                           <LifeBuoy className="w-10 h-10 mx-auto mb-4" />
                           <p className="text-sm">No support requests in the history.</p>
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