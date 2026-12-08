import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * 
 * Provides read-only access to verified holiday records and rules.
 * Automatically falls back to the internal baseline if Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Retrieve materialized instances (for counters and calculation)
    const records = await engine.getRecords();
    
    // 2. Retrieve canonical rules (for dropdowns and library listing)
    const rules = await engine.getCanonicalRules();

    if (!records || !rules) {
      throw new Error('DATA_RETRIEVAL_FAILURE');
    }

    const response = NextResponse.json({
      status: "success",
      records,
      rules
    });

    // Public cache policy: safe for non-PII cultural data
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=1800');
    
    return response;
  } catch (error: any) {
    console.error('PUBLIC_DATA_API_ERROR:', error?.message);
    
    return NextResponse.json({ 
      status: "error", 
      message: "The intelligence engine is temporarily unavailable." 
    }, { status: 500 });
  }
}
