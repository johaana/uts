import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * Serves verified canonical records to the public Explorer and Index.
 * Applies server-side filtering to exclude internal templates and drafts.
 */
export async function GET() {
  try {
    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules({ includeTemplates: false });

    const response = NextResponse.json({ 
      status: "success",
      records,
      rules
    });

    // 5-minute public cache for performance
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    
    return response;
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_FAILURE:', error);
    return NextResponse.json({ status: "error", message: "Data service temporarily unavailable" }, { status: 500 });
  }
}
