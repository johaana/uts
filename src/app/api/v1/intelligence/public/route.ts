import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * Provides unauthenticated access to verified records for the UI.
 * Strictly read-only and filtered by visibility logic in the engine.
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
  } catch (error: any) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal server error" 
    }, { status: 500 });
  }
}