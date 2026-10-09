"use client";

import React, { Suspense, useEffect, useState } from "react";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";
import { useSearchParams } from "next/navigation";
import { getFirestore } from "@/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { Loader2, ShieldAlert } from "lucide-react";

function DateIntelWidgetPageContent() {
  const searchParams = useSearchParams();
  const country = searchParams.get("country") || "IN";
  const theme = searchParams.get("theme") === "light" ? "light" : "dark";
  const agencyId = searchParams.get("agencyId") || "";
  
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    if (!agencyId) {
      setIsAuthorized(false);
      return;
    }

    const verify = async () => {
      try {
        const db = getFirestore();
        if (!db) return;
        
        // 1. Verify Widget Key Exists and is Active
        const q = query(
          collection(db, 'agencyWidgets'), 
          where('keyPrefix', '==', agencyId),
          where('status', '==', 'active'),
          limit(1)
        );
        const snap = await getDocs(q);
        
        if (snap.empty) {
          setIsAuthorized(false);
        } else {
          setIsAuthorized(true);
        }
      } catch (e) {
        setIsAuthorized(false);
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
          <p className="text-xs text-[#9AA1C0] leading-relaxed">Invalid or suspended distribution key. Please contact support.</p>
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
