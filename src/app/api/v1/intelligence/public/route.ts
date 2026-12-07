import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Heartbeat
 * Provides unauthenticated access to verified records for UI dropdowns and search.
 * This file resolves the 404 errors currently causing blank menus on the live site.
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
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('PUBLIC_API_FAILURE:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Data Engine Failure" 
    }, { status: 500 });
  }
}
