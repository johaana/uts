import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Provider (UNAUTHENTICATED)
 * Provides read-only access to verified canonical rules and materialized records.
 * Used for populating dropdowns and the public Explorer.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // Fetch materialized records for the current horizon
    const records = await engine.getRecords();
    
    // Fetch only the publicly visible canonical rules
    const rules = await engine.getCanonicalRules();

    const response = NextResponse.json({ 
      status: "success",
      records,
      rules
    });

    // Cache publicly for 1 hour to ensure performance on high-traffic landing pages
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=1800');
    
    return response;
  } catch (error: any) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Data service temporarily unavailable" 
    }, { status: 500 });
  }
}
