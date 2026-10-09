
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { InsuranceExpressWidget } from "@/components/widgets/InsuranceExpressWidget";
import { useSearchParams } from "next/navigation";
import { getFirestore } from "@/firebase";
import { collection, query, where, getDocs, limit, doc, getDoc } from "firebase/firestore";
import { Loader2, ShieldAlert } from "lucide-react";

function InsuranceWidgetPageContent() {
  const searchParams = useSearchParams();
  const agencyId = searchParams.get("agencyId") || "";
  
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState<string>("");

  useEffect(() => {
    if (!agencyId) {
      setIsAuthorized(false);
      setAuthError("No distribution key provided.");
      return;
    }

    const verify = async () => {
      try {
        const db = getFirestore();
        if (!db) return;
        
        const q = query(
          collection(db, 'agencyWidgets'), 
          where('keyPrefix', '==', agencyId),
          where('status', '==', 'active'),
          limit(1)
        );
        const snap = await getDocs(q);
        
        if (snap.empty) {
          setIsAuthorized(false);
          setAuthError("Invalid distribution key.");
          return;
        }

        const widgetData = snap.docs[0].data();
        const agencyRef = doc(db, 'agencies', widgetData.agencyId);
        const agencySnap = await getDoc(agencyRef);
        
        if (!agencySnap.exists() || agencySnap.data().status !== 'active') {
          setIsAuthorized(false);
          setAuthError("Agency account inactive.");
          return;
        }

        // Referer Whitelist Check
        const allowedDomains = agencySnap.data().allowedDomains || [];
        const currentReferrer = typeof document !== 'undefined' ? document.referrer : "";
        
        if (currentReferrer && allowedDomains.length > 0) {
            try {
                const refHost = new URL(currentReferrer).hostname.toLowerCase();
                const isWhitelisted = allowedDomains.some((d: string) => d.toLowerCase() === refHost || refHost.endsWith("." + d.toLowerCase()));
                if (!isWhitelisted) {
                    setIsAuthorized(false);
                    setAuthError(`Unauthorized domain: ${refHost}`);
                    return;
                }
            } catch (e) {}
        }

        setIsAuthorized(true);
      } catch (e) {
        setIsAuthorized(false);
        setAuthError("Security check failed.");
      }
    };

    verify();
  }, [agencyId]);

  if (isAuthorized === null) {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 bg-transparent">
        <Loader2 className="w-6 h-6 animate-spin text-[#4FD1C5] opacity-20" />
      </div>
    );
  }

  if (isAuthorized === false) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-transparent">
        <div className="bg-[#171D3A] border border-red-500/20 p-6 rounded-2xl text-center space-y-3 max-w-xs shadow-2xl">
          <ShieldAlert className="w-8 h-8 text-red-500 mx-auto" />
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Blocked</p>
          <p className="text-xs text-[#9AA1C0] leading-relaxed">{authError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-2 bg-transparent overflow-hidden">
      <InsuranceExpressWidget 
        agencyId={agencyId}
        className="w-full max-w-sm" 
      />
    </div>
  );
}

export default function InsuranceWidgetPage() {
  return (
    <Suspense fallback={<div className="h-40 w-full animate-pulse bg-white/5 rounded-2xl" />}>
      <InsuranceWidgetPageContent />
    </Suspense>
  );
}
