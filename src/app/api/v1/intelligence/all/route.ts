import { NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Internal Data Provider Route
 * Provides materialized records and canonical rules for internal UI components.
 * This route is restricted to Same-Origin requests for internal usage.
 */
export async function GET() {
  try {
    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules({ includeTemplates: true });

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'private, max-age=60'
      }
    });
  } catch (error) {
    console.error('INTERNAL_DATA_PROVIDER_ERROR:', error);
    return NextResponse.json({ status: "error", message: "Failed to fetch internal dataset." }, { status: 500 });
  }
}
