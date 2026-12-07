import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * 
 * Provides a secure, read-only feed of verified records and canonical rules.
 * This endpoint is the "heartbeat" that populates the public search and checker tools.
 */
export async function GET() {
  try {
    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    // Filter out internal placeholders to keep the public API clean
    const publicRules = rules.filter(r => !r.is_template_placeholder);

    return NextResponse.json({ 
      status: "success",
      records,
      rules: publicRules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_FAILURE:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal data synchronization error" 
    }, { status: 500 });
  }
}
