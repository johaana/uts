import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Data Provider Route
 * Provides read-only access to verified canonical rules and materialized records.
 * Filters out internal placeholders and templates for the public UI.
 */
export async function GET() {
  try {
    const engine = getSource();
    
    // 1. Get all materialized records (instances)
    const records = await engine.getRecords();
    
    // 2. Get all canonical rules (patterns) - exclude templates for public view
    const rules = await engine.getCanonicalRules({ includeTemplates: false });

    const response = NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        // Public data can be cached at the edge for performance
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });

    return response;
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Internal data service error" 
    }, { status: 500 });
  }
}
