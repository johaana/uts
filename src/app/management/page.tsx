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
  Settings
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
  updateAgencyDomains 
} from "./actions";

export default function ManagementPortalPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const auth = getAuth();
  const db = getFirestore();

  const [activeTab, setActiveTab] = useState<'overview' | 'widgets' | 'ledger' | 'agencies'>('overview');
  const [portalRole, setPortalRole] = useState<'admin' | 'agency_staff' | null>(null);
  const [assignedAgencyId, setAssignedAgencyId] = useState<string | null>(null);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [linkSent, setIsLinkSent] = useState(false);

  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [isCreatingWidget, setIsCreatingWidget] = useState(false);
  const [isRotatingWidget, setIsRotatingWidget] = useState<string | null>(null);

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

  const handleCreateWidget = async (agencyId: string) => {
    if (!user) return;
    setIsCreatingWidget(true);
    const token = await user.getIdToken();
    const res = await createAgencyWidget(token, agencyId);
    setIsCreatingWidget(false);
    if (res.success) {
      setGeneratedKey(res.rawKey);
      toast({ title: "Widget Key Generated", description: "Copy it now. It won't be shown again." });
    } else {
      toast({ title: "Failed", description: res.error, variant: "destructive" });
    }
  };

  const handleRotateWidget = async (widgetId: string) => {
    if (!user) return;
    setIsRotatingWidget(widgetId);
    const token = await user.getIdToken();
    const res = await rotateAgencyWidget(token, widgetId);
    setIsRotatingWidget(null);
    if (res.success) {
      setGeneratedKey(res.rawKey);
      toast({ title: "Widget Key Rotated", description: "The old secret is now invalid." });
    } else {
      toast({ title: "Failed", description: res.error, variant: "destructive" });
    }
  };

  const handleRevokeWidget = async (widgetId: string) => {
    if (!user) return;
    const token = await user.getIdToken();
    const res = await revokeAgencyWidget(token, widgetId);
    if (res.success) {
      toast({ title: "Widget Revoked" });
    } else {
      toast({ title: "Failed", description: res.error, variant: "destructive" });
    }
  };

  const handleUpdateDomains = async (agencyId: string, domainsRaw: string) => {
    if (!user) return;
    const domains = domainsRaw.split('\n').map(d => d.trim()).filter(Boolean);
    const token = await user.getIdToken();
    const res = await updateAgencyDomains(token, agencyId, domains);
    if (res.success) {
      toast({ title: "Domains Updated", description: "Changes may take a few minutes to propagate." });
    } else {
      toast({ title: "Failed", description: res.error, variant: "destructive" });
    }
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-[#E8A33D]" /></div>;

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
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]">{portalRole === 'admin' ? "Principal" : "Agency"} Dashboard</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase">{portalRole === 'admin' ? "Network" : "Portfolio"}</h1>
              <p className="text-[#9AA1C0] font-medium">{user.email}</p>
            </div>
            <Button variant="ghost" onClick={() => signOut(auth)} className="text-[#6E7495] uppercase font-bold text-[10px] tracking-widest"><LogOut className="mr-2 h-3.5 w-3.5" /> Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-12">
            <aside className="space-y-1">
               {[
                 { id: 'overview', label: 'Overview', icon: Activity },
                 { id: 'agencies', label: 'Agencies', icon: Globe, hidden: portalRole !== 'admin' },
                 { id: 'widgets', label: 'Widgets', icon: Code, hidden: portalRole !== 'admin' },
                 { id: 'ledger', label: 'Shadow Ledger', icon: FileText },
               ].filter(i => !i.hidden).map((item) => (
                 <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left", activeTab === item.id ? "bg-white/10 text-white font-bold" : "text-[#9AA1C0] hover:bg-white/5")}>
                   <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-[#E8A33D]" : "text-[#6E7495]")} />
                   <span className="text-sm">{item.label}</span>
                 </button>
               ))}
            </aside>

            <div className="space-y-8 text-left">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-4 shadow-xl">
                    <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Volume</CardTitle>
                    <span className="text-4xl font-bold font-serif text-white">₹{realPolicies?.reduce((acc, p: any) => acc + (p.premiumAmount || 0), 0).toLocaleString() || 0}</span>
                  </Card>
                  <Card className="bg-[#171D3A] border-white/10 p-8 rounded-3xl space-y-4 shadow-xl">
                    <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Policies</CardTitle>
                    <span className="text-4xl font-bold font-serif text-white">{realPolicies?.length || 0}</span>
                  </Card>
                </div>
              )}

              {activeTab === 'agencies' && portalRole === 'admin' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-serif font-bold">Distribution Partners</h2>
                  <div className="space-y-4">
                    {allAgencies?.map((agency: any) => (
                      <Card key={agency.id} className="bg-[#171D3A] border-white/10 p-8 rounded-3xl">
                         <div className="flex flex-col md:flex-row justify-between gap-8">
                            <div className="space-y-4 flex-1">
                               <div className="flex items-center gap-3">
                                  <h3 className="text-xl font-bold text-white">{agency.name}</h3>
                                  <Badge variant={agency.status === 'active' ? 'default' : 'destructive'} className="text-[9px] uppercase">{agency.status}</Badge>
                               </div>
                               <div className="space-y-1">
                                  <p className="text-xs text-[#9AA1C0]">ID: {agency.id}</p>
                                  <p className="text-xs text-[#9AA1C0]">Contact: {agency.contactEmail}</p>
                               </div>
                            </div>
                            <div className="w-full md:w-80 space-y-3">
                               <Label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Authorized Domains (one per line)</Label>
                               <textarea 
                                 defaultValue={agency.allowedDomains?.join('\n')}
                                 placeholder="example.com"
                                 className="w-full h-24 bg-[#0F1428] border border-white/10 rounded-xl p-3 text-sm font-mono text-white focus:outline-none focus:border-[#E8A33D]"
                                 onBlur={(e) => handleUpdateDomains(agency.id, e.target.value)}
                               />
                               <p className="text-[9px] text-[#6E7495] italic">Hostname only. No protocol or paths.</p>
                            </div>
                         </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'widgets' && portalRole === 'admin' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-serif font-bold">Widget Identity Management</h2>
                    <Button onClick={() => handleCreateWidget(assignedAgencyId || 'ADMIN')} disabled={isCreatingWidget} size="sm" className="bg-[#E8A33D] text-black font-bold">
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
                               <Badge variant={w.status === 'active' ? 'default' : 'destructive'} className="text-[9px] uppercase">{w.status}</Badge>
                            </div>
                            <p className="text-[10px] text-[#6E7495]">Prefix: {w.keyPrefix} · Agency: {w.agencyId}</p>
                         </div>
                         <div className="flex items-center gap-3">
                            {w.status === 'active' && (
                              <>
                                <Button 
                                  variant="ghost" 
                                  onClick={() => handleRotateWidget(w.id)} 
                                  disabled={isRotatingWidget === w.id}
                                  className="text-[#6E7495] hover:text-[#E8A33D] h-10 w-10 p-0 rounded-full"
                                >
                                  {isRotatingWidget === w.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                                </Button>
                                <Button variant="ghost" onClick={() => handleRevokeWidget(w.id)} className="text-red-500/60 hover:text-red-500 hover:bg-red-500/10 h-10 w-10 p-0 rounded-full">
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

              {activeTab === 'ledger' && (
                <Card className="bg-[#171D3A] border-white/10 rounded-3xl overflow-hidden shadow-2xl text-white">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">
                        <tr>
                          <th className="px-8 py-5">Transaction</th>
                          <th className="px-8 py-5">Status</th>
                          <th className="px-8 py-5">Premium</th>
                          <th className="px-8 py-5">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                         {realPolicies?.map((p: any) => (
                           <tr key={p.id} className="hover:bg-white/[0.02]">
                              <td className="px-8 py-6">
                                <p className="font-bold">{p.travelerName}</p>
                                <p className="font-mono text-[10px] text-[#4FD1C5]">{p.policyNumber || p.transactionId}</p>
                              </td>
                              <td className="px-8 py-6">
                                <Badge variant="outline" className={cn(
                                  "text-[9px] uppercase",
                                  p.status === 'issued' ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                                )}>{p.status}</Badge>
                              </td>
                              <td className="px-8 py-6 font-bold">₹{p.premiumAmount}</td>
                              <td className="px-8 py-6 text-[#6E7495]">{p.createdAt?.toDate().toLocaleDateString() || '—'}</td>
                           </tr>
                         ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

