import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * Provides read-only access to verified records for the Homepage and World Festivals search.
 * Filters out internal templates and placeholders.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // getRecords() and getCanonicalRules() already apply visibility filtering in AuthoritativeEngine
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules({ includeTemplates: false })
    ]);

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Data service temporarily unavailable" 
    }, { status: 500 });
  }
}
