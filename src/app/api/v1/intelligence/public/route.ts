import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Intelligence API Route
 * Provides read-only access to verified global cultural records and rules.
 * Implements strict filtering to exclude internal templates and placeholders.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Fetch materialized date instances (Publicly visible only)
    const records = await engine.getRecords();
    
    // 2. Fetch canonical rules (Excluding internal placeholders)
    const rules = await engine.getCanonicalRules({ includeTemplates: false });

    return NextResponse.json({
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('PUBLIC_API_FAILURE:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "An unexpected error occurred while retrieving intelligence data." 
    }, { status: 500 });
  }
}
