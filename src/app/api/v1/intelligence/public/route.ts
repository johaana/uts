import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Heartbeat
 * Provides unauthenticated access to verified records for UI dropdowns and counters.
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
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_HEARTBEAT_ERROR:', error);
    return NextResponse.json({ status: "error", message: "Internal Data Error" }, { status: 500 });
  }
}
