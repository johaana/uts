import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API Route
 * Provides read-only access to verified holiday records and canonical rules.
 * Supports fail-soft baseline fallback when Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules() // Default filters for publicly visible records
    ]);

    // Construct the standard response shape expected by the frontend
    const response = NextResponse.json({
      status: "success",
      records,
      rules
    }, {
      status: 200,
      headers: {
        // Safe public caching for verified holiday data
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      }
    });

    return response;
  } catch (error) {
    console.error('PUBLIC_INTELLIGENCE_ROUTE_ERROR:', error);
    
    // Fail-safe error response
    return NextResponse.json({
      status: "error",
      message: "Internal data service error"
    }, { status: 500 });
  }
}
