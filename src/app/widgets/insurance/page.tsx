
"use client";

import React, { Suspense } from "react";
import { InsuranceExpressWidget } from "@/components/widgets/InsuranceExpressWidget";
import { useSearchParams } from "next/navigation";

function InsuranceWidgetPageContent() {
  const searchParams = useSearchParams();
  const agencyId = searchParams.get("agencyId") || "WIDGET";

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
