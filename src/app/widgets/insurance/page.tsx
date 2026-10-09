"use client";

import React, { Suspense, useEffect, useState } from "react";
import { InsuranceExpressWidget } from "@/components/widgets/InsuranceExpressWidget";
import { useSearchParams } from "next/navigation";
import { getFirestore } from "@/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { Loader2, ShieldAlert } from "lucide-react";

function InsuranceWidgetPageContent() {
  const searchParams = useSearchParams();
  const agencyId = searchParams.get("agencyId") || "WIDGET";
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    // If it's a generic demo widget, allow it
    if (agencyId === "WIDGET" || agencyId === "PARTNER") {
      setIsAuthorized(true);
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
        setIsAuthorized(!snap.empty);
      } catch (e) {
        setIsAuthorized(false);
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
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Authorization Failed</p>
          <p className="text-xs text-[#9AA1C0] leading-relaxed">The distribution engine is not authorized for this source.</p>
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
