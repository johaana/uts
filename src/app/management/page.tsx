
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
  Send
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
  issueSandboxCredentials
} from "./actions";
import { issuePolicyAuthenticated, getQuotesAuthenticated } from "@/app/international-insurance/orchestrator";
import { verifiedCountryCount } from "@/lib/operational/visibility";
import type { NormalizedPlan } from "@/app/international-insurance/actions";
import { COUNTRY_LABELS } from "@/lib/calendar-intelligence";
import { format, startOfToday, addDays, isAfter } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'performance' | 'sales' | 'service' | 'widgets' | 'agencies' | 'institutional' | 'applications' | 'users';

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

  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
  const [appSearchTerm, setAppSearchTerm] = useState("");
  const [appFilterPathway, setAppFilterPathway] = useState("all");
  const [appFilterStatus, setAppFilterStatus] = useState("all");
  const [isUpdatingApp, setIsUpdatingApp] = useState<string | null>(null);
  const [isPromotingApp, setIsPromotingApp] = useState<string | null>(null);

  const [isInviting, setIsInviting] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<'agency_owner' | 'agency_staff'>('agency_staff');
  const [inviteAgencyId, setInviteAgencyId] = useState("");

  const [isSyncingClaims, setIsSyncingClaims] = useState<string | null>(null);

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
        role: 'admin'
      });
      if (res.success) {
        toast({ title: "Admin User Created", description: `UID: ${res.uid}` });
        setNewUserEmail("");
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsCreatingUser(false);
    }
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsInviting(true);
    try {
      const token = await user.getIdToken();
      const res = await createInvitation(token, {
        email: inviteEmail,
        role: inviteRole,
        agencyId: inviteAgencyId
      });
      if (res.success && res.rawToken) {
        setRevealedToken(res.rawToken);
        toast({ title: "Invitation Token Issued" });
        setInviteEmail("");
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } finally {
      setIsInviting(false);
    }
  };

  const handleSyncClaims = async (uid: string) => {
    setIsSyncingClaims(uid);
    const res = await syncUserClaims(uid);
    if (res.success) {
      toast({ title: "Claims Synchronized" });
    } else {
      toast({ title: "Sync Failed", variant: "destructive" });
    }
    setIsSyncingClaims(null);
  };

  const handleRevokeInvite = async (id: string) => {
    const token = await user!.getIdToken();
    await revokeInvitation(token, id);
    toast({ title: "Invitation Revoked" });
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

  const handleIssueSandbox = async (agencyId: string, type: 'api' | 'widget') => {
    if (!user) return;
    const key = crypto.randomUUID().replace(/-/g, '');
    await runAdmin(`Issue Sandbox ${type.toUpperCase()} Key`, (token) => 
      issueSandboxCredentials(token, { agencyId, type, idempotencyKey: key })
    );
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

  const userQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "users"), orderBy("updatedAt", "desc"));
  }, [db, portalRole]);

  const { data: allUsers } = useCollection(userQuery);

  const invitationQuery = useMemo(() => {
    if (!db || portalRole !== 'admin') return null;
    return query(collection(db, "invitations"), orderBy("createdAt", "desc"));
  }, [db, portalRole]);

  const { data: invitations } = useCollection(invitationQuery);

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

      {revealedToken && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
           <Card className="w-full max-w-lg bg-[#171D3A] border-blue-500 border-2 shadow-2xl rounded-[32px] overflow-hidden text-left relative">
              <div className="p-10 space-y-8">
                 <div className="space-y-4">
                    <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-500/20">
                       <Send className="w-7 h-7" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white">One-Time Invitation Token</h3>
                    <p className="text-sm text-[#9AA1C0] leading-relaxed">
                       This raw token will <b>never</b> be shown again. Deliver it securely to the recipient.
                    </p>
                 </div>

                 <div className="bg-[#0F1428] border border-white/10 p-6 rounded-2xl relative group">
                    <p className="text-[9px] font-bold text-[#6E7495] uppercase tracking-widest mb-3">Raw Token (Private)</p>
                    <code className="text-lg font-mono text-white break-all block pr-12">{revealedToken}</code>
                    <button 
                      onClick={() => { navigator.clipboard.writeText(revealedToken!); toast({ title: "Copied to clipboard" }); }}
                      className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-white/5 rounded-lg text-blue-500 transition-all"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                 </div>

                 <Button onClick={() => setRevealedToken(null)} className="w-full h-14 bg-blue-500 text-white font-bold uppercase tracking-widest text-xs rounded-xl">
                    I have delivered the token
                 </Button>
              </div>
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
                 { id: 'users', label: 'Identity & Access', icon: Users, hidden: portalRole !== 'admin' },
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
              {activeTab === 'users' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Identity & Access</h2>
                      <p className="text-[#9AA1C0]">Manage administrator accounts and monitor partner synchronization.</p>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 p-8">
                      <form onSubmit={handleCreateUser} className="space-y-6">
                         <h3 className="text-lg font-bold text-white flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-gold" /> Provision Admin</h3>
                         <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                               <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Admin Email</Label>
                               <Input type="email" value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} required placeholder="name@utsavs.com" className="bg-[#0F1428] border-white/10 h-12 rounded-xl" />
                            </div>
                            <div className="flex items-end">
                               <Button type="submit" disabled={isCreatingUser} className="h-12 px-8 bg-gold text-black font-bold uppercase text-[10px] tracking-widest rounded-xl">
                                  {isCreatingUser ? <Loader2 className="animate-spin" /> : "Create Platform Admin"}
                                </Button>
                            </div>
                         </div>
                      </form>
                   </Card>

                   <div className="space-y-6">
                      <h3 className="text-xl font-bold font-serif">Distribution Users</h3>
                      <div className="grid gap-4">
                         {allUsers?.map((u: any) => (
                           <Card key={u.uid} className="bg-[#171D3A] border-white/5 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                              <div className="space-y-1 text-left flex-1">
                                 <div className="flex items-center gap-3">
                                    <h4 className="font-bold text-white">{u.email}</h4>
                                    <Badge variant="outline" className={cn("text-[9px] uppercase", u.role === 'admin' ? "text-gold border-gold/20" : "text-[#4FD1C5] border-[#4FD1C5]/20")}>{u.role}</Badge>
                                 </div>
                                 <p className="text-xs text-[#6E7495]">Agency: {allAgencies?.find((a: any) => a.id === u.agencyId)?.name || 'Platform'}</p>
                              </div>
                              <div className="flex items-center gap-6 shrink-0">
                                 <div className="text-right space-y-1">
                                    <p className="text-[9px] font-bold text-[#6E7495] uppercase">Claims Sync</p>
                                    <div className="flex items-center gap-2">
                                       {u.claimsSynced ? (
                                         <span className="text-[10px] text-green-500 font-bold flex items-center gap-1"><Check className="w-3 h-3" /> Synchronized</span>
                                       ) : (
                                         <span className="text-[10px] text-red-400 font-bold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Out of Sync</span>
                                       )}
                                    </div>
                                 </div>
                                 {u.role !== 'admin' && (
                                   <Button onClick={() => handleSyncClaims(u.uid)} disabled={isSyncingClaims === u.uid} variant="outline" className="h-9 text-[9px] uppercase font-bold px-4 rounded-lg">
                                      {isSyncingClaims === u.uid ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3 mr-2" />}
                                      Retry Sync
                                   </Button>
                                 )}
                              </div>
                           </Card>
                         ))}
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                   <div className="flex justify-between items-center">
                     <h2 className="text-3xl font-serif font-bold">Distribution Network</h2>
                   </div>

                   <div className="grid gap-6">
                      {allAgencies?.map((agency: any) => (
                        <Card key={agency.id} className="bg-[#171D3A] border-white/10 overflow-hidden">
                           <div className="p-8 space-y-8">
                              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                                 <div className="space-y-1 text-left">
                                    <div className="flex items-center gap-3">
                                       <h3 className="text-2xl font-bold text-white">{agency.name}</h3>
                                       <Badge variant="outline" className={cn("text-[9px] uppercase", agency.status === 'active' ? "text-green-400" : "text-yellow-500")}>{agency.status}</Badge>
                                    </div>
                                    <p className="text-sm text-[#9AA1C0] font-medium">{agency.contactEmail} · Commission: {(agency.commissionRate * 100).toFixed(1)}%</p>
                                 </div>
                                 
                                 <div className="flex flex-wrap gap-3">
                                    <Button onClick={() => handleIssueSandbox(agency.id, 'api')} className="h-9 bg-[#E8A33D]/10 text-[#E8A33D] border border-[#E8A33D]/20 font-bold text-[9px] uppercase rounded-lg">
                                       <Terminal className="w-3 h-3 mr-2" /> Issue Sandbox API
                                    </Button>
                                    <Button onClick={() => handleIssueSandbox(agency.id, 'widget')} className="h-9 bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/20 font-bold text-[9px] uppercase rounded-lg">
                                       <Palette className="w-3 h-3 mr-2" /> Issue Sandbox Widget
                                    </Button>
                                 </div>
                              </div>

                              <div className="pt-6 border-t border-white/5 space-y-4">
                                 <h4 className="text-[10px] font-bold text-[#6E7495] uppercase tracking-widest">Authorized Domains</h4>
                                 <div className="flex flex-wrap gap-2">
                                    {agency.allowedDomains?.map((d: string) => (
                                      <span key={d} className="px-3 py-1 bg-white/5 rounded-lg text-xs text-[#9AA1C0] flex items-center gap-2 group">
                                         {d}
                                         <button onClick={() => handleRemoveDomain(agency, d)} className="text-red-400 opacity-0 group-hover:opacity-100 transition-all"><X className="w-3 h-3" /></button>
                                      </span>
                                    ))}
                                    <div className="flex gap-2">
                                       <Input 
                                         placeholder="Add domain..." 
                                         value={editingDomainsId === agency.id ? newDomain : ""}
                                         onChange={e => { setEditingDomainsId(agency.id); setNewDomain(e.target.value); }}
                                         className="h-8 bg-transparent border-dashed border-white/10 text-xs w-32"
                                       />
                                       <Button size="sm" onClick={() => handleAddDomain(agency)} variant="ghost" className="h-8 px-2"><Plus className="w-3 h-3" /></Button>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </Card>
                      ))}
                   </div>
                </div>
              )}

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
