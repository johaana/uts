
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
  Clock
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
  updateAgencyDomains,
  createSupportRequest,
  updateSupportRequestStatus
} from "./actions";
import { allEvents } from "@/lib/festival-data";
import { format, startOfToday, addDays, isAfter } from "date-fns";

type Tab = 'radar' | 'portfolio' | 'sales' | 'service' | 'widgets' | 'agencies';

export default function ManagementPortalPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const auth = getAuth();
  const db = getFirestore();

  const [activeTab, setActiveTab] = useState<Tab>('radar');
  const [portalRole, setPortalRole] = useState<'admin' | 'agency_staff' | null>(null);
  const [assignedAgencyId, setAssignedAgencyId] = useState<string | null>(null);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [isCreatingWidget, setIsCreatingWidget] = useState(false);
  const [isRotatingWidget, setIsRotatingWidget] = useState<string | null>(null);

  // Service Desk States
  const [servicePolicyId, setServicePolicyId] = useState("");
  const [serviceType, setServiceType] = useState<'refund' | 'claim' | 'amendment'>('refund');
  const [serviceMessage, setServiceMessage] = useState("");
  const [isSubmittingService, setIsSubmittingService] = useState(false);
  const [isResolving, setIsResolving] = useState<string | null>(null);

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
        }
      });
    }
  }, [user, db]);

  const ledgerQuery = useMemo(() => {
    if (!db || !user || !portalRole) return null;
    const base = collection(db, "policy_ledger");
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(50));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(50));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: realPolicies } = useCollection(ledgerQuery);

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
    if (portalRole === 'admin') return query(base, orderBy("createdAt", "desc"), limit(50));
    return query(base, where("agencyId", "==", assignedAgencyId), orderBy("createdAt", "desc"), limit(50));
  }, [db, user, portalRole, assignedAgencyId]);

  const { data: supportRequests } = useCollection(supportQuery);

  const radarEvents = useMemo(() => {
    const today = startOfToday();
    const limit = addDays(today, 30);
    return allEvents
      .filter(e => {
        const d = new Date(e.date.split(' - ')[0]);
        return isAfter(d, today) && d <= limit;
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

  const handleResolveRequest = async (requestId: string, status: 'resolved' | 'rejected') => {
    if (!user) return;
    setIsResolving(requestId);
    try {
      const token = await user.getIdToken();
      const res = await updateSupportRequestStatus(token, requestId, status, "Processed by Principal Admin.");
      if (res.success) {
        toast({ title: `Request ${status === 'resolved' ? 'Approved' : 'Rejected'}` });
      } else {
        toast({ title: "Error", description: res.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsResolving(null);
    }
  };

  const calculateFinance = (premium: number, rate: number) => {
    const net = premium / 1.18; // Assuming 18% GST inclusive
    const gst = premium - net;
    const commission = net * (rate || 0);
    return { net, gst, commission };
  };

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
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]">{portalRole === 'admin' ? "Principal" : "Agency"} Command Center</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase">Network Alpha</h1>
              <p className="text-[#9AA1C0] font-medium">{user.email}</p>
            </div>
            <Button variant="ghost" onClick={() => signOut(auth)} className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest"><LogOut className="mr-2 h-3.5 w-3.5" /> Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-12">
            <aside className="space-y-1">
               {[
                 { id: 'radar', label: 'Radar (Pulse)', icon: Activity },
                 { id: 'portfolio', label: 'Portfolio', icon: FileText },
                 { id: 'sales', label: 'Sales Desk', icon: DollarSign },
                 { id: 'service', label: 'Service Desk', icon: LifeBuoy },
                 { id: 'agencies', label: 'Network', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Identity', icon: Code, hidden: portalRole !== 'admin' },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:bg-white/5")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-8 text-left">
              
              {/* RADAR VIEW (Sitata inspired) */}
              {activeTab === 'radar' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Operational Radar</h2>
                      <p className="text-[#9AA1C0]">High-impact calendar events in the next 30 days.</p>
                   </div>
                   
                   <div className="grid md:grid-cols-2 gap-6">
                      {radarEvents.map((event, idx) => (
                        <Card key={idx} className="bg-[#171D3A] border-white/10 overflow-hidden group hover:border-[#E8A33D]/30 transition-all">
                           <div className="p-6 space-y-4">
                              <div className="flex items-center justify-between">
                                 <Badge variant="outline" className="bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/20 text-[9px] uppercase font-bold tracking-widest">
                                    {event.type}
                                 </Badge>
                                 <span className="text-[10px] font-mono text-[#6E7495]">{event.date}</span>
                              </div>
                              <div className="space-y-1">
                                 <h3 className="text-xl font-bold text-white">{event.name}</h3>
                                 <p className="text-xs text-[#9AA1C0] uppercase font-bold tracking-widest">{event.region}</p>
                              </div>
                              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                 <p className="text-xs text-[#9AA1C0] leading-relaxed italic">
                                    "Advisory: {event.description.split('.')[0]}. Expect local office closures and logistical modifications."
                                 </p>
                              </div>
                           </div>
                        </Card>
                      ))}
                   </div>
                </div>
              )}

              {/* PORTFOLIO (Upgraded Ledger) */}
              {activeTab === 'portfolio' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Gross Premium</p>
                        <p className="text-4xl font-bold font-serif text-white">₹{realPolicies?.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0).toLocaleString() || 0}</p>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Agency Commission</p>
                        <p className="text-4xl font-bold font-serif text-[#4FD1C5]">₹{realPolicies?.reduce((acc, p: any) => acc + (p.commissionAmount || 0), 0).toLocaleString() || 0}</p>
                      </Card>
                      <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Active Policies</p>
                        <p className="text-4xl font-bold font-serif text-white">{realPolicies?.filter((p:any) => p.status === 'issued').length || 0}</p>
                      </Card>
                   </div>

                   <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl text-white">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                            <tr>
                              <th className="px-8 py-5">Traveler</th>
                              <th className="px-8 py-5">Status</th>
                              <th className="px-8 py-5">Gross (Inc. Tax)</th>
                              <th className="px-8 py-5">Your Comm</th>
                              <th className="px-8 py-5">Date</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {realPolicies?.map((p: any) => (
                                 <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-8 py-6">
                                      <p className="font-bold text-white">{p.travelerName}</p>
                                      <p className="font-mono text-[10px] text-[#4FD1C5] uppercase">{p.policyNumber || 'PENDING'}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                      <Badge variant="outline" className={cn(
                                        "text-[9px] uppercase",
                                        p.status === 'issued' ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                                      )}>{p.status.replace('_', ' ')}</Badge>
                                    </td>
                                    <td className="px-8 py-6 font-bold">₹{p.premiumAmount.toLocaleString()}</td>
                                    <td className="px-8 py-6 text-[#4FD1C5] font-bold">₹{p.commissionAmount?.toLocaleString() || '0'}</td>
                                    <td className="px-8 py-6 text-[#6E7495]">{p.createdAt?.toDate().toLocaleDateString() || '—'}</td>
                                 </tr>
                               ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                </div>
              )}

              {/* SALES DESK (Manual Issuance) */}
              {activeTab === 'sales' && (
                <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <h2 className="text-3xl font-serif font-bold">Sales Desk</h2>
                      <p className="text-[#9AA1C0]">Issue international protection policies directly over the phone.</p>
                   </div>
                   <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl">
                      <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
                         <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                            <DollarSign className="w-8 h-8 text-[#E8A33D]" />
                         </div>
                         <div className="space-y-2">
                            <h3 className="text-xl font-bold">New Policy Issuance</h3>
                            <p className="text-sm text-[#9AA1C0] max-w-sm">
                               Connect directly to the Asego engine to issue a new policy. 
                               All sales from this desk are attributed to <b>{assignedAgencyId || 'ADMIN'}</b>.
                            </p>
                         </div>
                         <Button className="bg-[#E8A33D] text-black font-bold h-12 px-8 rounded-xl shadow-xl">
                            Launch Issue Form <Plus className="ml-2 w-4 h-4" />
                         </Button>
                      </div>
                   </Card>
                </div>
              )}

              {/* SERVICE DESK (Claims/Refunds) */}
              {activeTab === 'service' && (
                <div className="grid lg:grid-cols-[1fr_350px] gap-8 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-6">
                      <div className="space-y-2">
                         <h2 className="text-3xl font-serif font-bold">{portalRole === 'admin' ? "Network Support Queue" : "Service Requests"}</h2>
                         <p className="text-[#9AA1C0]">
                           {portalRole === 'admin' 
                             ? "Manage and resolve claims and refund requests from across the distribution network." 
                             : "Track and manage your agency's claims, refunds, and policy amendments."}
                         </p>
                      </div>
                      
                      <div className="space-y-4">
                         {supportRequests?.length ? supportRequests.map((req: any) => (
                           <Card key={req.id} className="bg-[#171D3A] border-white/10 p-6 space-y-6 relative group overflow-hidden">
                              <div className="flex items-center justify-between relative z-10">
                                 <div className="flex items-center gap-3">
                                    <Badge className="bg-[#4FD1C5]/20 text-[#4FD1C5] uppercase text-[9px] font-bold">{req.type}</Badge>
                                    <span className="font-mono text-xs text-white">{req.policyNumber}</span>
                                 </div>
                                 <Badge variant="outline" className={cn(
                                   "text-[9px] uppercase border-white/10",
                                   req.status === 'open' ? "text-yellow-500 border-yellow-500/20" : 
                                   req.status === 'resolved' ? "text-green-500 border-green-500/20" : "text-red-500 border-red-500/20"
                                 )}>{req.status}</Badge>
                              </div>
                              
                              <div className="space-y-2 relative z-10">
                                 <h4 className="font-bold text-lg text-white">{req.subject}</h4>
                                 <p className="text-sm text-[#9AA1C0] leading-relaxed">{req.message}</p>
                                 {req.resolutionNotes && (
                                   <div className="mt-4 p-4 bg-[#0F1428]/60 border-l-2 border-[#4FD1C5] rounded-r-lg">
                                      <p className="text-[10px] font-bold text-[#4FD1C5] uppercase mb-1">Resolution Note</p>
                                      <p className="text-xs text-[#F4F1E8] italic">"{req.resolutionNotes}"</p>
                                   </div>
                                 )}
                              </div>

                              <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                                 <div className="flex items-center gap-6 text-[9px] text-[#6E7495] uppercase font-bold">
                                    <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {req.createdAt?.toDate().toLocaleDateString()}</span>
                                    {portalRole === 'admin' && <span className="flex items-center gap-1.5 text-[#E8A33D]"><Globe className="w-3 h-3" /> {req.agencyId}</span>}
                                 </div>

                                 {portalRole === 'admin' && req.status === 'open' && (
                                   <div className="flex items-center gap-2">
                                      <Button 
                                        size="sm" 
                                        variant="ghost" 
                                        onClick={() => handleResolveRequest(req.id, 'rejected')}
                                        disabled={isResolving === req.id}
                                        className="h-8 text-red-500 hover:bg-red-500/10 text-[9px] font-bold uppercase tracking-widest"
                                      >
                                         Reject
                                      </Button>
                                      <Button 
                                        size="sm" 
                                        onClick={() => handleResolveRequest(req.id, 'resolved')}
                                        disabled={isResolving === req.id}
                                        className="h-8 bg-green-600 text-white hover:bg-green-500 text-[9px] font-bold uppercase tracking-widest px-4"
                                      >
                                         {isResolving === req.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Approve & Resolve"}
                                      </Button>
                                   </div>
                                 )}
                              </div>
                           </Card>
                         )) : (
                           <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl opacity-40">
                              <LifeBuoy className="w-12 h-12 mx-auto mb-4" />
                              <p className="text-sm">No active support requests.</p>
                           </div>
                         )}
                      </div>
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
                                 className="w-full h-10 bg-[#0F1428] border border-white/10 rounded-md px-3 text-sm focus:outline-none focus:border-[#E8A33D]"
                                 value={serviceType}
                                 onChange={e => setServiceType(e.target.value as any)}
                              >
                                 <option value="refund">Refund Request</option>
                                 <option value="claim">Claim Initiation</option>
                                 <option value="amendment">Data Amendment</option>
                              </select>
                           </div>
                           <div className="space-y-2">
                              <Label className="text-[10px] uppercase font-bold text-[#6E7495]">Detailed Message</Label>
                              <textarea 
                                 className="w-full h-32 bg-[#0F1428] border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-[#E8A33D]"
                                 placeholder="Please provide reason for request..."
                                 value={serviceMessage}
                                 onChange={e => setServiceMessage(e.target.value)}
                                 required
                              />
                           </div>
                           <Button type="submit" disabled={isSubmittingService} className="w-full bg-white text-black font-bold h-12 rounded-xl">
                              {isSubmittingService ? <Loader2 className="animate-spin" /> : "Submit Request"}
                           </Button>
                        </form>
                     </Card>
                   )}
                </div>
              )}

              {/* NETWORK (Admin Only) */}
              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-2xl font-serif font-bold">Distribution Partners</h2>
                  <div className="space-y-4">
                    {allAgencies?.map((agency: any) => (
                      <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-8 rounded-3xl">
                         <div className="flex flex-col md:flex-row justify-between gap-8">
                            <div className="space-y-4 flex-1">
                               <div className="flex items-center gap-3">
                                  <h3 className="text-xl font-bold text-white">{agency.name}</h3>
                                  <Badge variant={agency.status === 'active' ? 'default' : 'destructive'} className="text-[9px] uppercase font-bold">{agency.status}</Badge>
                               </div>
                               <div className="space-y-1">
                                  <p className="text-xs text-[#9AA1C0]">ID: {agency.id}</p>
                                  <p className="text-xs text-[#9AA1C0]">Rate: {(agency.commissionRate * 100).toFixed(1)}% Net</p>
                               </div>
                            </div>
                            <div className="w-full md:w-80 space-y-3">
                               <Label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Authorized Domains</Label>
                               <textarea 
                                 defaultValue={agency.allowedDomains?.join('\n')}
                                 placeholder="example.com"
                                 className="w-full h-24 bg-[#0F1428] border border-white/10 rounded-xl p-3 text-sm font-mono text-white focus:outline-none focus:border-[#E8A33D]"
                                 onBlur={(e) => updateAgencyDomains(user.getIdToken(), agency.id, e.target.value.split('\n'))}
                               />
                               <p className="text-[9px] text-[#6E7495] italic">Hostname only. No protocol.</p>
                            </div>
                         </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* IDENTITY (Admin Only) */}
              {activeTab === 'widgets' && portalRole === 'admin' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-serif font-bold">Widget Identity Matrix</h2>
                    <Button onClick={() => {
                        user.getIdToken().then(token => {
                           setIsCreatingWidget(true);
                           createAgencyWidget(token, assignedAgencyId || 'ADMIN')
                             .then(res => { if(res.success) setGeneratedKey(res.rawKey!); })
                             .finally(() => setIsCreatingWidget(false));
                        });
                    }} disabled={isCreatingWidget} size="sm" className="bg-[#E8A33D] text-black font-bold">
                       <Plus className="w-4 h-4 mr-2" /> New Widget Key
                    </Button>
                  </div>

                  {generatedKey && (
                    <Card className="bg-green-500/10 border-green-500/20 p-6 space-y-3">
                       <p className="text-xs font-bold text-green-500 uppercase tracking-widest">Secret Key Generated</p>
                       <p className="text-[10px] text-[#9AA1C0]">This is the only time this secret will be shown. Copy it securely.</p>
                       <div className="flex gap-2">
                          <code className="bg-black/40 p-3 rounded-lg flex-1 font-mono text-sm break-all">{generatedKey}</code>
                          <Button size="icon" variant="secondary" onClick={() => { navigator.clipboard.writeText(generatedKey); toast({ title: "Copied" }); }}><Copy className="w-4 h-4" /></Button>
                       </div>
                    </Card>
                  )}

                  <div className="space-y-4">
                    {widgets?.map((w: any) => (
                      <Card key={w.id} className="bg-[#171D3A] border-white/10 p-6 flex items-center justify-between group">
                         <div className="space-y-1">
                            <div className="flex items-center gap-3">
                               <span className="font-mono text-xs font-bold text-white">ID: {w.id}</span>
                               <Badge variant={w.status === 'active' ? 'default' : 'destructive'} className="text-[9px] uppercase font-bold">{w.status}</Badge>
                            </div>
                            <p className="text-[10px] text-[#6E7495]">Prefix: {w.keyPrefix} · Agency: {w.agencyId}</p>
                         </div>
                         <div className="flex items-center gap-3">
                            {w.status === 'active' && (
                              <>
                                <Button 
                                  variant="ghost" 
                                  onClick={() => {
                                    user.getIdToken().then(token => rotateAgencyWidget(token, w.id).then(res => { if(res.success) setGeneratedKey(res.rawKey!); }));
                                  }} 
                                  className="text-[#6E7495] hover:text-[#E8A33D] h-10 w-10 p-0 rounded-full"
                                >
                                   <RefreshCw className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" onClick={() => {
                                  user.getIdToken().then(token => revokeAgencyWidget(token, w.id));
                                }} className="text-red-500/60 hover:text-red-500 hover:bg-red-500/10 h-10 w-10 p-0 rounded-full">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                         </div>
                      </Card>
                    ))}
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
