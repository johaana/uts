import { NextRequest, NextResponse } from 'next/server';
import { OperationalQuery, UserPurpose } from '@/lib/operational/types';
import { COUNTRY_LABELS } from '@/lib/calendar-intelligence';
import { getSource } from '@/lib/operational/source';
import { coverageFor, yearCoverage } from '@/lib/operational/visibility';
import { authenticatePartnerRequest } from '@/lib/server/api-auth';
import { evaluateQuery, resolveNow } from '@/lib/operational/engine';

const SUPPORTED_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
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
 * Refactored for Module 2E.2: Environment-aware and jurisdiction-enforced.
 */
export async function GET(req: NextRequest) {
  const apiKey = req.headers.get("x-api-key");
  const apiSecret = req.headers.get("x-api-secret");

  const auth = await authenticatePartnerRequest(apiKey, apiSecret);

  if (!auth.ok) {
    return NextResponse.json(
      { status: "error", error: { code: auth.status === 429 ? "QUOTA_EXCEEDED" : "UNAUTHORIZED", message: auth.error } },
      { status: auth.status }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawJurisdiction = searchParams.get('jurisdiction');
  const date = searchParams.get('date');
  const rawPurpose = (searchParams.get('purpose') || 'travel') as UserPurpose;

  if (!rawJurisdiction || !date) {
    return NextResponse.json({ status: "error", error: { code: "MISSING_PARAMETERS", message: "Parameters 'jurisdiction' and 'date' are required." } }, { status: 400 });
  }

  const jurisdiction = rawJurisdiction.trim().toUpperCase();

  // --- AUTHORIZATION ENFORCEMENT ---
  if (auth.allowedJurisdictions && !auth.allowedJurisdictions.includes(jurisdiction)) {
    return NextResponse.json({ status: "error", error: { code: "JURISDICTION_NOT_ALLOWED", message: `Your credential is not authorized for jurisdiction: ${jurisdiction}` } }, { status: 403 });
  }

  if (!isValidISODate(date)) {
    return NextResponse.json({ status: "error", error: { code: "INVALID_DATE", message: "Date must be YYYY-MM-DD." } }, { status: 400 });
  }

  if (!SUPPORTED_PURPOSES.includes(rawPurpose)) {
    return NextResponse.json({ status: "error", error: { code: "INVALID_PURPOSE", message: `Supported purposes: ${SUPPORTED_PURPOSES.join(", ")}.` } }, { status: 400 });
  }

  try {
    const engine = getSource();
    const rules = await engine.getCanonicalRules({ env: auth.environment });
    const now = resolveNow();

    const query: OperationalQuery = {
      destination: jurisdiction,
      startDate: date,
      endDate: date,
      purpose: rawPurpose
    };

    const records = evaluateQuery(rules, query, now);
    const coverage = coverageFor(rules, jurisdiction);
    const years = yearCoverage(rules, jurisdiction);

    const response = NextResponse.json({
      status: "success",
      query: { jurisdiction, date, purpose: rawPurpose },
      records,
      metadata: {
        timestamp: new Date().toISOString(),
        source_connected: true,
        environment: auth.environment,
        coverage,
        year_coverage: years
      }
    });

    response.headers.set("X-Utsavs-Environment", auth.environment);
    response.headers.set("Cache-Control", "private, max-age=300");

    return response;

  } catch (error) {
    console.error('API_ROUTE_ERROR:', error);
    return NextResponse.json({ status: "error", error: { code: "INTERNAL_ERROR", message: "Unexpected failure." } }, { status: 500 });
  }
}
