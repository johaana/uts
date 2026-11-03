import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Data Provider
 * Provides filtered access to verified and publicly servable records.
 * Anonymous access is allowed.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // getRecords() and getCanonicalRules() already apply isPubliclyVisible filtering
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Authentication service error" 
    }, { status: 500 });
  }
}
