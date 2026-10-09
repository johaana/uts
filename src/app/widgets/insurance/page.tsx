import React from "react";
import { InsuranceExpressWidget } from "@/components/widgets/InsuranceExpressWidget";
import { resolveWidgetAccess } from "@/lib/server/widget-access";
import { ShieldAlert } from "lucide-react";

export const dynamic = 'force-dynamic';

/**
 * @fileOverview Insurance Express Widget (Server Component)
 */
export default async function InsuranceWidgetPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ widget?: string }> 
}) {
  const params = await searchParams;
  const widgetId = params.widget || "";

  const access = await resolveWidgetAccess(widgetId);

  if (!access.ok) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-transparent">
        <div className="bg-[#171D3A] border border-red-500/20 p-8 rounded-2xl text-center space-y-4 max-w-xs shadow-2xl">
          <ShieldAlert className="w-10 h-10 text-red-500 mx-auto" />
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Access Restricted</p>
          <p className="text-xs text-[#9AA1C0] leading-relaxed">Unauthorised origin.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-2 bg-transparent overflow-hidden">
      <InsuranceExpressWidget 
        agencyId={widgetId}
        className="w-full max-w-sm" 
      />
    </div>
  );
}
