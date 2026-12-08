import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API Route
 * Provides read-only access to verified records and canonical rules.
 * Supports baseline fallback when Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules()
    ]);

    const response = NextResponse.json({
      status: "success",
      records,
      rules
    });

    // Public verified intelligence is safe to cache for high performance
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    
    return response;
  } catch (error) {
    console.error('PUBLIC_INTELLIGENCE_API_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal intelligence engine error" 
    }, { status: 500 });
  }
}
