import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API Route
 * 
 * Provides filtered, public-ready access to the authoritative 
 * intelligence engine. Supports fallback to verified internal 
 * baseline if Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // getRecords() and getCanonicalRules() in the authoritative engine 
    // already enforce public visibility and handle baseline fallback.
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules()
    ]);

    const response = NextResponse.json({
      status: "success",
      records,
      rules
    }, { status: 200 });

    // Cache policy for public cultural data: 1 hour at edge, 5 mins browser.
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=59, max-age=300');

    return response;

  } catch (error) {
    console.error('PUBLIC_INTELLIGENCE_API_FAILURE:', error);
    return NextResponse.json(
      { status: "error", message: "Internal Data Engine Error" }, 
      { status: 500 }
    );
  }
}
