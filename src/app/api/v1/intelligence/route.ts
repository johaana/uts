import { NextRequest, NextResponse } from 'next/server';
import { getOperationalImpact } from '@/lib/operational/adapter';
import { UserPurpose } from '@/lib/operational/types';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import { getSource } from '@/lib/operational/source';
import { coverageFor, yearCoverage } from '@/lib/operational/visibility';
import { authenticatePartnerRequest } from '@/lib/server/api-auth';

const SUPPORTED_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

/**
 * Validates that a string is a valid ISO-8601 date (YYYY-MM-DD)
 */
function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * @fileOverview Utsavs Intelligence API v1
 * 
 * Endpoint: GET /api/v1/intelligence
 * Authentication: X-API-KEY and X-API-SECRET headers
 */
export async function GET(req: NextRequest) {
  // 1. Authentication & Quota Management
  const apiKey = req.headers.get("x-api-key");
  const apiSecret = req.headers.get("x-api-secret");

  const auth = await authenticatePartnerRequest(apiKey, apiSecret);

  if (!auth.ok) {
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: auth.status === 429 ? "QUOTA_EXCEEDED" : "UNAUTHORIZED",
          message: auth.error
        }
      },
      { status: auth.status }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawJurisdiction = searchParams.get('jurisdiction');
  const date = searchParams.get('date');
  const rawPurpose = searchParams.get('purpose') || 'travel';

  // 2. Presence Validation
  if (!rawJurisdiction || !date) {
    return NextResponse.json(
      { 
        status: "error",
        error: {
          code: "MISSING_PARAMETERS", 
          message: "Parameters 'jurisdiction' and 'date' are required." 
        }
      }, 
      { status: 400 }
    );
  }

  // 3. Semantic Validation
  const jurisdiction = rawJurisdiction.trim().toUpperCase();
  if (!COUNTRY_LABELS[jurisdiction]) {
    return NextResponse.json(
      { 
        status: "error",
        error: {
          code: "INVALID_JURISDICTION", 
          message: "Unsupported jurisdiction code." 
        }
      }, 
      { status: 400 }
    );
  }

  if (!isValidISODate(date)) {
    return NextResponse.json(
      { 
        status: "error",
        error: {
          code: "INVALID_DATE", 
          message: "Date must be YYYY-MM-DD." 
        }
      }, 
      { status: 400 }
    );
  }

  if (!SUPPORTED_PURPOSES.includes(rawPurpose as UserPurpose)) {
    return NextResponse.json(
      { 
        status: "error",
        error: {
          code: "INVALID_PURPOSE", 
          message: `Supported purposes: ${SUPPORTED_PURPOSES.join(", ")}.` 
        }
      }, 
      { status: 400 }
    );
  }

  try {
    // 4. Query the Temporal Engine
    const rawResult = await getOperationalImpact({
      destination: jurisdiction,
      startDate: date,
      endDate: date,
      purpose: rawPurpose as UserPurpose
    });

    const engine = getSource();
    const allRules = await engine.getCanonicalRules({ includeTemplates: true });
    const coverage = coverageFor(allRules, jurisdiction);
    const years = yearCoverage(allRules, jurisdiction);

    // 5. Success Response
    const response = NextResponse.json({
      status: "success",
      query: { jurisdiction, date, purpose: rawPurpose },
      records: rawResult.records,
      metadata: {
        ...rawResult.metadata,
        coverage,
        year_coverage: years
      }
    }, { status: 200 });

    // Private cache ensures no cross-partner data leakage at the edge
    response.headers.set("Cache-Control", "private, max-age=300");

    return response;

  } catch (error) {
    console.error('API_ROUTE_ERROR:', error);
    return NextResponse.json({ status: "error", error: { code: "INTERNAL_ERROR", message: "Unexpected failure." } }, { status: 500 });
  }
}
