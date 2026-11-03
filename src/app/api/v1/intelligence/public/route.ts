import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Public Registry Provider
 * Provides only servable (verified) rules and records for anonymous UI components.
 */
export async function GET() {
  try {
    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules({ includeTemplates: false });

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });
  } catch (error) {
    console.error('PUBLIC_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ 
      status: "error", 
      message: "Failed to fetch public dataset." 
    }, { status: 500 });
  }
}
