import { NextRequest, NextResponse } from 'next/server';
import { getSource } from '@/lib/operational/source';
import { verifySession, getAuthoritativeUser } from '@/lib/server/admin';

/**
 * @fileOverview Internal Data Provider Route (SECURED)
 * Provides full registry access including drafts/templates for authorized users.
 */
export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null;

    if (!token) {
      return NextResponse.json({ status: "error", message: "UNAUTHENTICATED" }, { status: 401 });
    }

    // 1. Verify Session Identity
    const decoded = await verifySession(token);
    
    // 2. Resolve Authoritative Metadata
    const user = await getAuthoritativeUser(decoded.uid);

    // 3. Status Check
    if (user.status !== 'active') {
      return NextResponse.json({ status: "error", message: "ACCOUNT_SUSPENDED" }, { status: 403 });
    }

    // 4. Role Authorization
    if (!['admin', 'agency_owner', 'agency_staff'].includes(user.role)) {
      return NextResponse.json({ status: "error", message: "UNAUTHORIZED_ROLE" }, { status: 403 });
    }

    const engine = getSource();
    const records = await engine.getRecords();
    const rules = await engine.getCanonicalRules({ includeTemplates: true });

    return NextResponse.json({ 
      status: "success",
      records,
      rules
    }, {
      headers: {
        'Cache-Control': 'private, no-store'
      }
    });
  } catch (error: any) {
    const message = String(error?.message || '');
    const status = message.includes('UNAUTHORIZED') ? 401 : 500;
    
    if (status === 500) {
      console.error('INTERNAL_DATA_PROVIDER_ERROR:', error);
    }

    return NextResponse.json({ 
      status: "error", 
      message: status === 401 ? "Invalid session" : "Authentication service error" 
    }, { status });
  }
}
