import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';
import { isPubliclyVisible } from '@/lib/operational/visibility';

/**
 * @fileOverview Public Intelligence API Endpoint.
 * Returns only verified and publicly visible records.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // Explicitly fetch only publicly visible canonical rules
    const rules = await engine.getCanonicalRules({ includeTemplates: false });
    
    // Fetch and filter materialized records
    const allRecords = await engine.getRecords();
    const publicRecords = allRecords.filter(r => isPubliclyVisible(r));

    const response = NextResponse.json({
      status: "success",
      rules,
      records: publicRecords
    }, {
      headers: {
        // Cache public results for 5 minutes at the edge
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });

    return response;
  } catch (error: any) {
    console.error('PUBLIC_INTELLIGENCE_API_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal source failure" 
    }, { status: 500 });
  }
}
