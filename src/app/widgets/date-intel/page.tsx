
"use client";

import React, { Suspense } from "react";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";
import { useSearchParams } from "next/navigation";

function DateIntelWidgetPageContent() {
  const searchParams = useSearchParams();
  const country = searchParams.get("country") || "IN";
  const theme = searchParams.get("theme") === "light" ? "light" : "dark";
  const agencyId = searchParams.get("agencyId") || "";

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
