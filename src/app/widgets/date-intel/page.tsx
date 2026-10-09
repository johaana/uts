import React from "react";
import { DateIntelWidget } from "@/components/widgets/DateIntelWidget";
import { resolveWidgetAccess } from "@/lib/server/widget-access";
import { ShieldAlert } from "lucide-react";

/**
 * @fileOverview Date Intel Widget (Server Component)
 * Implementation of strict server-side origin verification.
 */
export default async function DateIntelWidgetPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ widget?: string; country?: string; theme?: string; color?: string }> 
}) {
  const params = await searchParams;
  const widgetId = params.widget || "";
  const country = params.country || "IN";
  const theme = params.theme === "light" ? "light" : "dark";
  const color = params.color || "";

  const access = await resolveWidgetAccess(widgetId);

  if (!access.ok) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-transparent">
        <div className="bg-[#171D3A] border border-red-500/20 p-8 rounded-2xl text-center space-y-4 max-w-xs shadow-2xl">
          <ShieldAlert className="w-10 h-10 text-red-500 mx-auto" />
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Access Restricted</p>
          <p className="text-xs text-[#9AA1C0] leading-relaxed">This widget is not authorised for this site.</p>
        </div>
      </div>
    );
  }

  // Use agency brand color if no override provided
  const finalColor = color || access.brandColor || "";

  return (
    <div className="min-h-screen flex items-center justify-center p-2 bg-transparent overflow-hidden">
      <DateIntelWidget 
        countryCode={country} 
        theme={theme as "light" | "dark"} 
        className="w-full max-w-sm" 
      />
    </div>
  );
}
