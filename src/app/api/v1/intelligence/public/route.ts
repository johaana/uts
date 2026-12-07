import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Heartbeat
 * Provides unauthenticated access to verified records for UI dropdowns and search.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // Fetch materialized records and canonical rules from the server-side engine
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    return NextResponse.json({ 
      status: "success", 
      records, 
      rules 
    }, {
      headers: {
        // Cache publicly for 1 hour to optimize performance
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_HEARTBEAT_FAILURE:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Temporal engine initialization failure" 
    }, { status: 500 });
  }
}
