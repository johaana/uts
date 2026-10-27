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
import { getSource } from "@/lib/operational/source";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies' | 'institutional';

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
    categoryId: "CT_01", startDate: format(addDays(startOfToday(), 7), "yyyy-MM-dd"),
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
      
      setPortalRole(role || null);
      setAssignedAgencyId(aId || null);

      if (aId) {
        const aSnap = await getDoc(doc(db, "agencies", aId));
        if (aSnap.exists()) {
            setAgencyData(aSnap.data());
        }
      }
      
      const engine = getSource();
      const rules = await engine.getCanonicalRules({ includeTemplates: true });
      setVCount(verifiedCountryCount(rules));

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

  const runAdmin = async (label: string, fn: (token: string) => Promise<{ success: boolean; error?: string; widgetPublicId?: string; widgetSecret?: string }>) => {
    if (!user) return;
    const res = await fn(await user.getIdToken());
    
    if (res.success && res.widgetSecret) {
      setRevealedSecret(res.widgetSecret);
    }

    toast({ 
      title: res.success ? `${label}: done` : `${label}: failed`, 
      description: res.success ? (res.widgetSecret ? "New credential issued." : undefined) : res.error, 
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
    if (!realPolicies) return { total: 0, volume: 0, claims: 0 };
    const issued = realPolicies.filter((p: any) => p.status === 'issued');
    const total = issued.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0);
    return { total, volume: issued.length, claims: realPolicies.filter((p: any) => p.status === 'claim_filed').length };
  }, [realPolicies]);

  const handleGetQuotes = async () => {
    if (!user) return;
    setIsFetchingQuotes(true);
    try {
      const token = await user.getIdToken();
      const res = await getQuotesAuthenticated(token, { age: salesFormData.age, duration: salesFormData.duration, categoryId: salesFormData.categoryId });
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
    } finally { setIsFetchingQuotes(false); }
  };

  const handleManualSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPlan) return;
    setIsIssuing(true);
    
    // Payload explicitly matches the orchestrator expectations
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
        // Success path: rotate key for next transaction
        idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, '');
        toast({ 
          title: "Policy Issued", 
          description: res.warning ? `Policy issued; ledger confirmation pending (ref ${res.ref})` : `Ref: ${res.policyNumber}` 
        });
        setActiveTab('portfolio');
      } else {
        // Handle definite failure vs uncertain status
        if (res.error === 'PROVIDER_STATUS_UNKNOWN') {
           // Do NOT rotate key; let admin investigate the "reconciliation_required" record
           toast({ 
             title: "Status Uncertain", 
             description: res.msg, 
             variant: "destructive" 
           });
        } else {
           // Clear key for definite failure so user can retry safely
           idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, '');
           toast({ title: "Issuance Error", description: res.msg || res.error, variant: "destructive" });
        }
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

  const handleResolveRequest = async (requestId: string, status: any) => {
    const note = prompt("Resolution notes (required):");
    if (!note || note.length < 5) return alert("Resolution note is required.");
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
    const res = await createSupportRequest(token, { policyNumber: servicePolicyId, type: serviceType, message: serviceMessage });
    if (res.success) {
      toast({ title: "Request Created", description: `ID: ${res.requestId}` });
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
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(100));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(100));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: supportRequests } = useCollection(supportQuery);

  const inquiryQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "institutional_inquiries");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: inquiries } = useCollection(inquiryQuery);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-[#0F1428]"><Loader2 className="animate-spin text-[#E8A33D]" /></div>;

  if (!user) {
    return (
      <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col">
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
    <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans flex flex-col relative">
      <Header />

      {/* ONE-TIME SECRET MODAL */}
      {revealedSecret && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
           <Card className="w-full max-lg bg-[#1E2650] border-gold border-2 shadow-2xl rounded-[32px] overflow-hidden text-left relative">
              <div className="p-10 space-y-8">
                 <div className="space-y-4">
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold border border-gold/20">
                       <Key className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white">Save your Secret</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">
                       This secret will be shown <b>only once</b>. It is required for backend-to-backend API authentication.
                       We do not store it in plain text; if lost, you must rotate the key.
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

                 <Button onClick={() => setRevealedSecret(null)} className="w-full h-14 bg-gold text-black font-bold uppercase tracking-widest text-xs">
                    I have saved the secret
                 </Button>
              </div>
           </Card>
        </div>
      )}

      {/* INSTITUTIONAL INQUIRY MODAL */}
      {isInquiryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
           <Card className="w-full max-w-lg bg-[#171D3A] border-white/10 shadow-3xl rounded-[32px] overflow-hidden text-left relative">
              <button onClick={() => setIsInquiryModalOpen(false)} className="absolute top-6 right-6 p-2 text-[#6E7495] hover:text-white transition-colors"><X className="w-5 h-5" /></button>
              <form onSubmit={handleCreateInquiry} className="p-10 space-y-8">
                 <div className="space-y-4">
                    <div className="w-14 h-14 bg-[#4FD1C5]/10 rounded-2xl flex items-center justify-center text-[#4FD1C5] border border-[#4FD1C5]/20">
                       <Building2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white">Institutional Desk Inquiry</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">Submit an enquiry for bulk group assessments. <b>Privacy Boundary:</b> No passenger PII is collected at this stage.</p>
                 </div>

                 <div className="space-y-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Inquiry Title</Label>
                       <Input value={inquiryTitle} onChange={e => setInquiryTitle(e.currentTarget.value)} required placeholder="e.g. Student Cohort - London" className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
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

                 <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                    <p className="text-[10px] text-[#9AA1C0] leading-relaxed italic">"Enquiries are reviewed by our Institutional Desk. You will be contacted for detailed coordination over a secure channel."</p>
                 </div>

                 <Button type="submit" disabled={isSubmittingInquiry} className="w-full h-14 bg-[#4FD1C5] text-[#0F1428] font-bold text-sm uppercase tracking-widest shadow-xl">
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
                 { id: 'radar', label: 'Radar (Pulse)', icon: Activity },
                 { id: 'institutional', label: 'Institutional Desk', icon: Building2 },
                 { id: 'performance', label: 'Performance', icon: BarChart3 },
                 { id: 'portfolio', label: 'Portfolio', icon: FileText },
                 { id: 'sales', label: 'Sales Desk', icon: DollarSign },
                 { id: 'service', label: 'Service Desk', icon: LifeBuoy },
                 { id: 'agencies', label: 'Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Widgets', icon: Palette, hidden: portalRole === 'agency_staff' },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:text-white")}>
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
                      <p className="text-[#9AA1C0]">Verified planning signals for {vCount} jurisdictions in the next 30 days.</p>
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

              {activeTab === 'institutional' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-serif font-bold">Institutional Desk</h2>
                        <p className="text-[#9AA1C0]">Manage large cohorts and group-logic assessments.</p>
                      </div>
                      <Button onClick={() => setIsInquiryModalOpen(true)} className="bg-[#4FD1C5] text-[#0F1428] font-bold h-12 px-8 rounded-full uppercase tracking-widest text-[10px] shadow-xl">
                        <FileUp className="w-4 h-4 mr-2" /> New Institutional Enquiry
                      </Button>
                   </div>

                   <div className="space-y-6">
                      {inquiries && inquiries.length > 0 ? inquiries.map((inquiry: any) => (
                        <Card key={inquiry.id} className="bg-[#171D3A] border-white/10 p-8 flex flex-col md:flex-row justify-between gap-8 hover:border-white/20 transition-all">
                           <div className="space-y-4 flex-1">
                              <div className="flex items-center gap-3">
                                 <Badge variant="outline" className="bg-white/5 border-white/10 text-[#6E7495] uppercase text-[9px] font-bold px-3 py-1">{inquiry.type}</Badge>
                                 <span className="text-[10px] font-mono text-[#6E7495]">ID: {inquiry.id}</span>
                              </div>
                              <h3 className="text-2xl font-bold font-serif text-white">{inquiry.title}</h3>
                              <div className="flex flex-wrap items-center gap-6 text-[11px] font-medium text-[#9AA1C0]">
                                 <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {inquiry.rowCount} Travellers</span>
                                 <span className="flex items-center gap-2 font-mono uppercase text-[#4FD1C5]"><FileSpreadsheet className="w-3.5 h-3.5" /> {inquiry.manifestFormat}</span>
                                 <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {inquiry.createdAt?.toDate().toLocaleDateString()}</span>
                              </div>
                           </div>
                           <div className="flex items-center gap-4 shrink-0">
                              <div className="text-right space-y-1">
                                 <p className="text-[9px] font-bold uppercase tracking-widest text-[#6E7495]">Status</p>
                                 <Badge className={cn("uppercase text-[10px] font-bold h-7 px-4", inquiry.status === 'pending' ? "bg-yellow-500/10 text-yellow-500" : "bg-[#4FD1C5]/10 text-[#4FD1C5]")}>
                                    {inquiry.status}
                                 </Badge>
                              </div>
                              <div className="h-12 w-px bg-white/5 mx-2" />
                              {portalRole === 'admin' && inquiry.status === 'pending' && (
                                <Button 
                                  onClick={async () => {
                                    const t = await user!.getIdToken();
                                    await updateInquiryStatus(t, inquiry.id, 'reviewing');
                                  }} 
                                  className="bg-white/5 hover:bg-white/10 border-white/10 text-[9px] uppercase font-bold h-10 px-4"
                                >
                                  Begin Review
                                </Button>
                              )}
                           </div>
                        </Card>
                      )) : (
                        <div className="p-24 border-2 border-dashed border-white/10 rounded-[40px] text-center space-y-8 bg-white/5 opacity-60">
                           <Building2 className="w-16 h-16 text-[#6E7495] mx-auto" />
                           <div className="space-y-2">
                             <h3 className="text-2xl font-bold font-serif">No Active Enquiries</h3>
                             <p className="text-[#9AA1C0] max-sm mx-auto">The Institutional Desk is for managing group data under strict privacy protocols.</p>
                           </div>
                           <Button onClick={() => setIsInquiryModalOpen(true)} variant="outline" className="border-white/10 text-[10px] uppercase font-bold h-12 px-10 rounded-full">New Enquiry</Button>
                        </div>
                      )}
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
                            <tr><th className="px-8 py-5">Traveler</th><th className="px-8 py-5">Status</th><th className="px-8 py-5">Premium</th><th className="px-8 py-5">Action</th></tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {realPolicies?.map((p: any) => (
                               <React.Fragment key={p.id}>
                                  <tr className="hover:bg-white/[0.02] transition-colors">
                                     <td className="px-8 py-6"><p className="font-bold">{p.travelerName}</p><p className="font-mono text-[10px] text-[#6E7495]">{p.policyNumber || 'PENDING'}</p></td>
                                     <td className="px-8 py-6">
                                       <Badge variant="outline" className={cn(
                                         "text-[9px] uppercase border-white/10",
                                         p.status === 'reconciliation_required' && "text-red-400 border-red-500/20 bg-red-500/5",
                                         p.status === 'issued' && "text-green-400 border-green-500/20 bg-green-500/5"
                                       )}>
                                         {p.status?.replace('_', ' ')}
                                       </Badge>
                                     </td>
                                     <td className="px-8 py-6 font-bold">₹{p.premiumAmount?.toLocaleString()}</td>
                                     <td className="px-8 py-6"><button onClick={() => setExpandedPolicyId(expandedPolicyId === p.id ? null : p.id)} className="text-[#6E7495] font-bold text-[9px] uppercase">Audit</button></td>
                                  </tr>
                                  {expandedPolicyId === p.id && (
                                    <tr>
                                      <td colSpan={4} className="bg-black/20 p-8 border-b border-white/5">
                                         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-[10px]">
                                            <div className="space-y-1"><p className="font-bold text-[#6E7495] uppercase">Order ID</p><p className="font-mono">{p.transactionId}</p></div>
                                            <div className="space-y-1"><p className="font-bold text-[#6E7495] uppercase">Departure</p><p>{p.startDate}</p></div>
                                            <div className="space-y-1"><p className="font-bold text-[#6E7495] uppercase">Environment</p><p className="uppercase">{p.environment}</p></div>
                                            <div className="space-y-1"><p className="font-bold text-[#6E7495] uppercase">Provider Ref</p><p className="font-mono">{p.txRef}</p></div>
                                            {p.errorCode && <div className="space-y-1 col-span-full pt-4 border-t border-white/5"><p className="font-bold text-red-400 uppercase">Error Context</p><p>{p.errorCode}</p></div>}
                                         </div>
                                      </td>
                                    </tr>
                                  )}
                               </React.Fragment>
                             ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-24 text-center space-y-8">
                           <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center"><FileText className="w-10 h-10 text-[#6E7495]" /></div>
                           <div className="space-y-2">
                             <h3 className="text-xl font-bold">No Transaction Data</h3>
                             <p className="text-[#9AA1C0] max-w-xs mx-auto text-sm">Once policies are issued through the Sales Desk or Widgets, they will appear here for audit and reconciliation.</p>
                           </div>
                           <Button onClick={() => setActiveTab('sales')} variant="outline" className="border-white/10">Launch Sales Desk</Button>
                        </div>
                      )}
                   </Card>
                </div>
              )}

              {activeTab === 'sales' && (
                <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-right-4">
                   <h2 className="text-3xl font-serif font-bold">Sales Desk</h2>
                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                      <form onSubmit={handleManualSale} className="p-8 md:p-10 space-y-8">
                         <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Traveler Name</Label><Input value={salesFormData.name} onChange={e => setSalesFormData({...salesFormData, name: e.currentTarget.value})} required className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Email Address</Label><Input type="email" value={salesFormData.email} onChange={e => setSalesFormData({...salesFormData, email: e.currentTarget.value})} required className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Mobile Number</Label><Input placeholder="10 digits" value={salesFormData.mobileNo} onChange={e => setSalesFormData({...salesFormData, mobileNo: e.currentTarget.value})} required pattern="\d{10}" className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Passport Number</Label><Input placeholder="A1234567" value={salesFormData.passport} onChange={e => setSalesFormData({...salesFormData, passport: e.currentTarget.value.toUpperCase()})} required pattern="[A-Z0-9]{5,15}" className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Date of Birth</Label><Input type="date" value={salesFormData.dob} onChange={e => setSalesFormData({...salesFormData, dob: e.currentTarget.value})} required className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Travel Category</Label><select value={salesFormData.categoryId} onChange={e => setSalesFormData({...salesFormData, categoryId: e.currentTarget.value})} className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-12 px-3 text-sm"><option value="CT_01">Leisure / Individual</option><option value="CT_02">Business</option><option value="CT_03">Student Journey</option></select></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Departure Date</Label><Input type="date" value={salesFormData.startDate} onChange={e => setSalesFormData({...salesFormData, startDate: e.currentTarget.value})} required className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Duration (Days)</Label><Input type="number" value={salesFormData.duration} onChange={e => setSalesFormData({...salesFormData, duration: e.currentTarget.value})} required className="bg-[#0F1428] border-white/10 h-12" /></div>
                            <div className="space-y-2 md:col-span-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Residential Pincode (6 digits)</Label><Input value={salesFormData.pincode} onChange={e => setSalesFormData({...salesFormData, pincode: e.currentTarget.value})} required pattern="\d{6}" className="bg-[#0F1428] border-white/10 h-12" /></div>
                         </div>
                         <div className="pt-6 border-t border-white/5 space-y-6">
                            <Button type="button" onClick={handleGetQuotes} disabled={isFetchingQuotes} className="w-full bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/30 font-bold text-[10px] uppercase h-12">Calculate Premium</Button>
                            {availablePlans.length > 0 && (
                              <div className="space-y-4 animate-in fade-in zoom-in-95">
                                 {availablePlans.map(plan => (
                                   <button key={plan.planId} type="button" onClick={() => setSelectedPlan(plan)} className={cn("w-full flex items-center justify-between p-6 rounded-2xl border transition-all", selectedPlan?.planId === plan.planId ? "bg-[#E8A33D]/10 border-[#E8A33D]" : "bg-white/5 border-white/10")}>
                                      <div className="text-left"><p className="font-bold text-white text-lg">{plan.name}</p><p className="text-[9px] uppercase tracking-widest text-[#6E7495]">{plan.insurer}</p></div>
                                      <div className="text-right font-display text-2xl font-bold">₹{plan.premium.toLocaleString()}</div>
                                   </button>
                                 ))}
                                 <Button type="submit" disabled={isIssuing} className="w-full h-16 bg-[#E8A33D] text-black font-bold text-xl rounded-2xl shadow-xl active:scale-95 transition-all">
                                   {isIssuing ? <Loader2 className="animate-spin" /> : "Issue Authoritative Policy"}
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
                   <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
                      <div className="space-y-6">
                         {supportRequests && supportRequests.length > 0 ? supportRequests.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left relative overflow-hidden">
                              <div className="flex items-center justify-between"><Badge className="bg-white/10 text-white uppercase text-[9px]">{req.type}</Badge><span className="text-[10px] font-mono text-[#6E7495]">Ref: {req.policyNumber}</span></div>
                              <h4 className="text-xl font-bold text-white">{req.subject}</h4>
                              <p className="text-sm text-[#9AA1C0] leading-relaxed italic">"{req.message}"</p>
                              {req.status === 'open' && portalRole === 'admin' && (
                                <div className="pt-6 border-t border-white/5 flex gap-4">
                                   <Button onClick={() => handleResolveRequest(req.id, 'resolved')} className="bg-[#4FD1C5] text-[#0F1428] font-bold text-[10px] uppercase h-10 px-6 ml-auto">Mark Resolved</Button>
                                </div>
                              )}
                              {req.status !== 'open' && (
                                <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                                   <p className="text-[9px] font-bold uppercase tracking-widest text-[#4FD1C5]">Resolution</p>
                                   <p className="text-xs text-[#F4F1E8]">{req.resolutionNotes}</p>
                                </div>
                              )}
                           </Card>
                         )) : (
                            <div className="p-20 border-2 border-dashed border-white/10 rounded-[32px] text-center space-y-6 bg-white/5 opacity-60">
                               <LifeBuoy className="w-12 h-12 text-[#6E7495] mx-auto" />
                               <p className="text-sm">No active support requests found.</p>
                            </div>
                         )}
                      </div>
                      
                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-8 sticky top-28">
                         <div className="space-y-1">
                            <h3 className="text-xl font-bold">New Request</h3>
                            <p className="text-xs text-[#9AA1C0]">Submit a claim or refund query.</p>
                         </div>
                         <form onSubmit={handleCreateRequest} className="space-y-6">
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Policy Number</Label><Input value={servicePolicyId} onChange={e => setServicePolicyId(e.currentTarget.value.toUpperCase())} required className="bg-[#0F1428] border-white/10" /></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Request Type</Label><select value={serviceType} onChange={e => setServiceType(e.currentTarget.value as any)} className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-11 px-3 text-sm text-white"><option value="refund">Refund Request</option><option value="claim">Claim Initiation</option><option value="amendment">Policy Amendment</option></select></div>
                            <div className="space-y-2"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Message / Notes</Label><textarea value={serviceMessage} onChange={e => setServiceMessage(e.currentTarget.value)} required className="w-full h-32 bg-[#0F1428] border-white/10 rounded-xl p-3 text-sm focus:outline-none" /></div>
                            <Button type="submit" disabled={isSubmittingService} className="w-full bg-[#E8A33D] text-black font-bold h-12 rounded-xl">{isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Request"}</Button>
                         </form>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
                      <div className="space-y-6">
                         {allAgencies?.map((agency: any) => (
                           <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-8 space-y-8 text-left">
                              <div className="flex justify-between items-start gap-6">
                                 <div className="space-y-2">
                                    <h4 className="text-2xl font-bold text-white">{agency.name}</h4>
                                    <p className="text-[10px] font-mono text-[#6E7495] uppercase tracking-widest">{agency.contactEmail} · ID: {agency.id}</p>
                                 </div>
                                 <div className="flex gap-2">
                                    {agency.status === 'pending_review' ? (
                                       <div className="flex gap-2 items-center">
                                          <Input type="number" placeholder="12" className="w-16 h-10 bg-[#0F1428] border-white/10 text-center" value={approveRates[agency.id] || ""} onChange={e => setApproveRates({...approveRates, [agency.id]: e.currentTarget.value})} />
                                          <Button onClick={() => runAdmin('Approve', t => approveAgency(t, agency.id, Number(approveRates[agency.id])/100))} disabled={!approveRates[agency.id]} className="bg-white text-black font-bold h-10 px-4">Approve</Button>
                                       </div>
                                    ) : (
                                       <Button variant="ghost" onClick={() => runAdmin('Suspend', t => suspendAgency(t, agency.id))} className="text-[#6E7495] hover:text-red-500 font-bold text-[9px] uppercase"><Ban className="w-3 h-3 mr-1" /> Suspend</Button>
                                    )}
                                 </div>
                              </div>
                              
                              {editingDomainsId === agency.id && (
                                <div className="p-6 bg-black/20 rounded-2xl border border-white/5 space-y-6 animate-in slide-in-from-top-2">
                                   <div className="space-y-3">
                                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">Authorized Domains</p>
                                      <div className="flex flex-wrap gap-2">
                                         {agency.allowedDomains?.map((d: string) => (
                                           <Badge key={d} className="bg-[#0F1428] text-white py-1.5 px-3 flex items-center gap-2 group border border-white/10">
                                              {d}
                                              <button onClick={() => handleRemoveDomain(agency, d)} className="text-[#6E7495] hover:text-red-500 transition-colors"><Trash2 className="w-3 h-3" /></button>
                                           </Badge>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="flex gap-2">
                                      <Input placeholder="example.com" value={newDomain} onChange={e => setNewDomain(e.currentTarget.value.toLowerCase())} className="bg-[#0F1428] border-white/10" />
                                      <Button onClick={() => handleAddDomain(agency)} disabled={isUpdatingDomains || !newDomain} className="bg-white/10 text-white font-bold h-10 px-6">Add</Button>
                                   </div>
                                </div>
                              )}

                              <div className="pt-6 border-t border-white/5 flex gap-4">
                                <Button onClick={() => runAdmin('Widget', t => createAgencyWidget(t, agency.id))} className="bg-white/5 hover:bg-white/10 border-white/10 text-[9px] uppercase font-bold h-10 px-6 rounded-xl">Create Widget ID</Button>
                                <Button variant="outline" onClick={() => setEditingDomainsId(editingDomainsId === agency.id ? null : agency.id)} className={cn("border-white/10 text-[9px] uppercase font-bold h-10 px-6", editingDomainsId === agency.id && "bg-white/10 border-white/30")}><Settings2 className="w-3.5 h-3.5 mr-2" /> Permissions</Button>
                              </div>
                           </Card>
                         ))}
                      </div>

                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl h-fit sticky top-28 space-y-12">
                         <div className="space-y-6">
                            <h3 className="text-xl font-bold flex items-center gap-2"><UserPlus className="w-5 h-5" /> Create Access</h3>
                            <form onSubmit={handleCreateUser} className="space-y-4">
                               <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Professional Email</Label><Input value={newUserEmail} onChange={(e) => setNewUserEmail(e.currentTarget.value)} required className="bg-[#0F1428] border-white/10 h-11" /></div>
                               <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Role</Label><select className="w-full bg-[#0F1428] border border-white/10 rounded-xl h-11 px-3 text-sm text-white" value={newUserRole} onChange={e => setNewUserRole(e.currentTarget.value as any)}><option value="agency_staff">Agency Staff</option><option value="agency_owner">Agency Owner</option><option value="admin">Principal Admin</option></select></div>
                               {newUserRole !== 'admin' && (
                                 <div className="space-y-1.5"><Label className="text-[10px] uppercase font-bold text-[#6E7495]">Agency ID</Label><Input value={newUserAgencyId} onChange={(e) => setNewUserAgencyId(e.currentTarget.value)} required placeholder="AG_..." className="bg-[#0F1428] border-white/10 h-11" /></div>
                               )}
                               <Button type="submit" disabled={isCreatingUser} className="w-full h-14 bg-[#E8A33D] text-black font-bold h-12 rounded-xl mt-4 shadow-xl active:scale-95 transition-all">{isCreatingUser ? <Loader2 className="animate-spin" /> : "Authorize User"}</Button>
                            </form>
                         </div>
                      </Card>
                   </div>
                </div>
              )}

              {activeTab === 'widgets' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <h2 className="text-3xl font-serif font-bold">Distribution Assets</h2>
                   <div className="grid lg:grid-cols-[1fr_420px] gap-8">
                      <div className="space-y-6">
                         {widgets && widgets.length > 0 ? widgets.map((w: any) => (
                           <Card key={w.id} className="bg-[#171D3A] border-white/10 p-8 space-y-6 text-left group">
                              <div className="flex items-center justify-between"><code className="text-2xl font-mono text-[#4FD1C5] font-bold tracking-widest">{w.keyPrefix}</code><Badge className={cn("uppercase text-[9px] font-bold tracking-widest px-3 py-1", w.status === 'active' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>{w.status}</Badge></div>
                              <div className="p-6 bg-[#0B0F22] rounded-2xl border border-white/5 space-y-4">
                                 <div className="flex items-center justify-between">
                                    <p className="text-[9px] font-bold text-[#6E7495] uppercase tracking-widest">Embed Snippet</p>
                                    <button onClick={() => { navigator.clipboard.writeText(`<div id="utsavs-date-widget"></div>\n<script \n  src="https://www.utsavs.com/api/v1/loader" \n  data-widget="${w.keyPrefix}"\n  data-country="IN"\n></script>`); toast({ title: "Snippet Copied" }); }} className="text-[#4FD1C5] font-bold text-[10px] uppercase flex items-center gap-1.5 hover:underline"><Copy className="w-3 h-3" /> Copy</button>
                                 </div>
                                 <pre className="text-[11px] font-mono text-[#9AA1C0] break-all whitespace-pre-wrap leading-relaxed">{`<div id="utsavs-date-widget"></div>\n<script \n  src="https://www.utsavs.com/api/v1/loader" \n  data-widget="${w.keyPrefix}"\n  data-country="IN"\n></script>`}</pre>
                              </div>
                              <div className="flex gap-4">
                                 <Button variant="outline" onClick={() => runAdmin('Rotate', t => rotateAgencyWidget(t, w.id))} className="border-white/10 text-[9px] uppercase font-bold h-10 px-6 rounded-xl hover:bg-white/5">Rotate Key</Button>
                                 <Button variant="ghost" onClick={() => runAdmin('Revoke', t => revokeAgencyWidget(t, w.id))} className="text-red-500 hover:text-red-400 font-bold text-[9px] uppercase h-10 px-0">Revoke Permanent</Button>
                              </div>
                           </Card>
                         )) : (
                            <div className="p-20 border-2 border-dashed border-white/10 rounded-[32px] text-center space-y-6 bg-white/5 opacity-60">
                               <Palette className="w-12 h-12 text-[#6E7495] mx-auto" />
                               <p className="text-sm">No distribution widgets created yet.</p>
                               {portalRole === 'admin' && <p className="text-xs">Select an agency in the Network tab to issue a new widget ID.</p>}
                            </div>
                         )}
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
