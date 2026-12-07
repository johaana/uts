import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Provider Route
 * Provides read-only access to verified records and rules.
 * This is the "heartbeat" required to populate the Homepage Checker and Search.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // getRecords and getCanonicalRules already apply the isPubliclyVisible filter
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    const response = NextResponse.json({ 
      status: "success",
      records,
      rules
    });

    // Public cache for performance
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=1800');

    return response;
  } catch (error: any) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ status: "error", message: "Internal server error" }, { status: 500 });
  }
}
