import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence Heartbeat
 * Provides unauthenticated access to verified records and rules for public UI components.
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
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    });
  } catch (error) {
    console.error('PUBLIC_INTELLIGENCE_ROUTE_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "An internal error occurred while fetching data." 
    }, { status: 500 });
  }
}
