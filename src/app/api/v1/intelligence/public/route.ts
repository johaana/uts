import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API v1
 * Provides filtered, verified cultural intelligence data.
 * Supports fail-soft baseline fallback when Firestore is disconnected.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // The engine methods getRecords() and getCanonicalRules() 
    // are already configured in source.ts to:
    // 1. Fallback to baseline if adminDb is null (fail-soft).
    // 2. Filter for isPubliclyVisible() records (security).
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules();

    const response = NextResponse.json({ 
      status: "success", 
      records, 
      rules 
    });

    // Public cache policy for non-sensitive cultural data
    response.headers.set('Content-Type', 'application/json');
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');

    return response;
  } catch (error: any) {
    console.error('PUBLIC_API_HEARTBEAT_FAILURE:', error?.message);
    return NextResponse.json({ 
      status: "error", 
      message: "The intelligence engine is currently unavailable." 
    }, { status: 500 });
  }
}
