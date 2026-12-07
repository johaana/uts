import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Provider Route
 * Provides read-only access to verified intelligence records and rules.
 * This is the "heartbeat" that populates the public-facing dropdowns and search bars.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // Fetch materialized records (instances for 2026/2027)
    const records = await engine.getRecords();
    
    // Fetch canonical rules (the logic definitions)
    // isPubliclyVisible filter is applied internally by the engine
    const rules = await engine.getCanonicalRules({ includeTemplates: true });

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        // High performance cache for public data
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal data service error" 
    }, { status: 500 });
  }
}
