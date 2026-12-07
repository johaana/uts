import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Heartbeat
 * Provides unauthenticated access to verified records for UI dropdowns.
 * This file restores the connection between the verified database and the frontend.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // Fetch both materialized records and canonical rules
    // getRecords() filters for publicly visible events
    // getCanonicalRules() provides the baseline for country dropdowns
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules()
    ]);

    const response = NextResponse.json({ 
      status: "success", 
      records, 
      rules 
    }, {
      status: 200
    });

    // Set cache headers to optimize performance and reduce server load
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    
    return response;
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_FAILURE:', error);
    return NextResponse.json(
      { status: "error", message: "Internal Data Engine Error" }, 
      { status: 500 }
    );
  }
}
