import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API v1.1
 * 
 * Provides verified holiday records and rules for public consumption.
 * Supports deterministic baseline fallback when Firestore is unavailable.
 */

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Fetch data from the authoritative engine.
    // getRecords() handles public filtering and baseline fallback internally.
    // getCanonicalRules() defaults to public visibility (filtering out templates).
    const [records, rules] = await Promise.all([
      engine.getRecords(),
      engine.getCanonicalRules()
    ]);

    if (!records || !rules) {
      throw new Error('ENGINE_RECOVERY_FAILED');
    }

    // 2. Construct public-safe response
    const response = NextResponse.json({
      status: "success",
      records,
      rules
    });

    // 3. Apply hardened cache policy for public temporal data.
    // s-maxage=3600 (1hr) on edge; stale-while-revalidate=86400 (24hrs) for resilience.
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    
    return response;

  } catch (error: any) {
    // Fail-closed for logs: do not expose internal engine state to the public internet.
    console.error('PUBLIC_API_FAILURE:', error?.message);
    
    return NextResponse.json({ 
      status: "error", 
      message: "Operational intelligence service is temporarily unavailable." 
    }, { status: 500 });
  }
}
