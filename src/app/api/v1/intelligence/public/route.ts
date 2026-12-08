import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

export const dynamic = 'force-dynamic';

/**
 * @fileOverview Public Intelligence API v1.2
 * 
 * Endpoint: GET /api/v1/intelligence/public
 * Returns only publicly visible records and rules.
 * Supports verified baseline fallback when Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Fetch materialized instances for the operational horizon
    const records = await engine.getRecords();
    
    // 2. Fetch canonical rules (engine automatically filters for public visibility)
    const rules = await engine.getCanonicalRules();

    const response = NextResponse.json({
      status: "success",
      records,
      rules
    });

    // 3. Public caching (safe for verified cultural data)
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    
    return response;

  } catch (error: any) {
    console.error('PUBLIC_INTELLIGENCE_API_FAILURE:', error?.message);
    
    return NextResponse.json({
      status: "error",
      message: "An internal error occurred while fetching intelligence data."
    }, { status: 500 });
  }
}
