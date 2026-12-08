import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API v1.1
 * 
 * Provides read-only access to materialized records and canonical rules.
 * Enforces strict public visibility: filters out internal templates and placeholders.
 * Supports verified baseline fallback when Firestore is unavailable.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Retrieve all publicly visible data from the engine
    const allRules = await engine.getCanonicalRules();
    const allRecords = await engine.getRecords();

    // 2. Strict Filter: Remove internal templates/placeholders for the public-facing API
    const rules = allRules.filter(r => r.is_template_placeholder !== true);
    const records = allRecords.filter(r => r.is_template_placeholder !== true);

    const response = NextResponse.json({
      status: "success",
      records,
      rules
    });

    // 3. Cache Policy: 1 hour CDN cache, 30 min revalidation window
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=1800');
    
    return response;
  } catch (error) {
    // Fail-Safe: Log error internally and return a controlled, safe response
    console.error('PUBLIC_API_FAILURE:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Intelligence source unavailable" 
    }, { status: 500 });
  }
}
