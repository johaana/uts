
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";
import { useSearchParams } from "next/navigation";
import { getFirestore } from "@/firebase";
import { collection, query, where, getDocs, limit, doc, getDoc } from "firebase/firestore";
import { Loader2, ShieldAlert } from "lucide-react";

function DateIntelWidgetPageContent() {
  const searchParams = useSearchParams();
  const country = searchParams.get("country") || "IN";
  const theme = searchParams.get("theme") === "light" ? "light" : "dark";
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
        
        // 1. Resolve Widget Key
        const q = query(
          collection(db, 'agencyWidgets'), 
          where('keyPrefix', '==', agencyId),
          where('status', '==', 'active'),
          limit(1)
        );
        const snap = await getDocs(q);
        
        if (snap.empty) {
          setIsAuthorized(false);
          setAuthError("Invalid or suspended distribution key.");
          return;
        }

        const widgetData = snap.docs[0].data();
        const agencyRef = doc(db, 'agencies', widgetData.agencyId);
        const agencySnap = await getDoc(agencyRef);
        
        if (!agencySnap.exists() || agencySnap.data().status !== 'active') {
          setIsAuthorized(false);
          setAuthError("Agency account is not active.");
          return;
        }

        // 2. Domain Referer Check (Production Hardening)
        const allowedDomains = agencySnap.data().allowedDomains || [];
        const currentReferrer = typeof document !== 'undefined' ? document.referrer : "";
        
        if (currentReferrer && allowedDomains.length > 0) {
            try {
                const refHost = new URL(currentReferrer).hostname.toLowerCase();
                const isWhitelisted = allowedDomains.some((d: string) => d.toLowerCase() === refHost || refHost.endsWith("." + d.toLowerCase()));
                if (!isWhitelisted) {
                    setIsAuthorized(false);
                    setAuthError(`Domain ${refHost} is not whitelisted.`);
                    return;
                }
            } catch (e) {
                // If referer is invalid URL format, ignore but log for analytics later
            }
        }
        
        setIsAuthorized(true);
      } catch (e) {
        setIsAuthorized(false);
        setAuthError("Security verification failed.");
      }
    };

    verify();
  }, [agencyId]);

  if (isAuthorized === null) {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 bg-transparent">
        <Loader2 className="w-6 h-6 animate-spin text-[#E8A33D] opacity-20" />
      </div>
    );
  }

  if (isAuthorized === false) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-transparent">
        <div className="bg-[#171D3A] border border-red-500/20 p-6 rounded-2xl text-center space-y-3 max-w-xs shadow-2xl">
          <ShieldAlert className="w-8 h-8 text-red-500 mx-auto" />
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Authorization Failed</p>
          <p className="text-xs text-[#9AA1C0] leading-relaxed">{authError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-2 bg-transparent overflow-hidden">
      <DateIntelWidget 
        countryCode={country} 
        theme={theme} 
        agencyId={agencyId}
        className="w-full max-w-sm" 
      />
    </div>
  );
}

export default function DateIntelWidgetPage() {
  return (
    <Suspense fallback={<div className="h-40 w-full animate-pulse bg-white/5 rounded-2xl" />}>
      <DateIntelWidgetPageContent />
    </Suspense>
  );
}
