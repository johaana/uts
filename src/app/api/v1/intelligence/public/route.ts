import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

export const dynamic = 'force-dynamic';

/**
 * @fileOverview Public Intelligence Data Provider
 * Serves verified, non-placeholder records to the public-facing tool.
 */
export async function GET() {
  try {
    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ status: "error", message: "INTERNAL_ERROR" }, { status: 500 });
  }
}
