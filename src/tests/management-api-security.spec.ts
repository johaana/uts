import { NextRequest } from 'next/server';
import { GET } from '@/app/api/v1/intelligence/all/route';
import { verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { getSource } from '@/lib/operational/source';

/**
 * @fileOverview Management API Authorization Security Tests
 */

jest.mock('@/lib/server/admin', () => ({
  verifySession: jest.fn(),
  getAuthoritativeUser: jest.fn(),
}));

jest.mock('@/lib/operational/source', () => ({
  getSource: jest.fn().mockReturnValue({
    getRecords: jest.fn().mockResolvedValue([]),
    getCanonicalRules: jest.fn().mockResolvedValue([]),
  }),
}));

describe('Management API Security Gate (/api/v1/intelligence/all)', () => {
  const createReq = (token?: string) => {
    const headers = new Headers();
    if (token) headers.set('authorization', `Bearer ${token}`);
    return new NextRequest('http://localhost/api/v1/intelligence/all', { headers });
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('rejects unauthenticated request', async () => {
    const req = createReq();
    const res = await GET(req);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.message).toBe('UNAUTHENTICATED');
  });

  test('rejects invalid or expired session', async () => {
    (verifySession as jest.Mock).mockRejectedValue(new Error('UNAUTHORIZED'));
    const req = createReq('invalid-token');
    const res = await GET(req);
    expect(res.status).toBe(401);
  });

  test('rejects suspended agency/user', async () => {
    (verifySession as jest.Mock).mockResolvedValue({ uid: 'user_1' });
    (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'admin', status: 'suspended' });
    const req = createReq('valid-token');
    const res = await GET(req);
    expect(res.status).toBe(403);
    const data = await res.json();
    expect(data.message).toBe('ACCOUNT_SUSPENDED');
  });

  test('rejects authenticated but unauthorized role (e.g. traveler)', async () => {
    (verifySession as jest.Mock).mockResolvedValue({ uid: 'user_1' });
    (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'traveler', status: 'active' });
    const req = createReq('valid-token');
    const res = await GET(req);
    expect(res.status).toBe(403);
    const data = await res.json();
    expect(data.message).toBe('UNAUTHORIZED_ROLE');
  });

  test('allows authorized admin user', async () => {
    (verifySession as jest.Mock).mockResolvedValue({ uid: 'admin_1' });
    (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'admin', status: 'active' });
    const req = createReq('admin-token');
    const res = await GET(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe('success');
  });

  test('fails closed on infrastructure failure', async () => {
    (verifySession as jest.Mock).mockRejectedValue(new Error('DATABASE_OFFLINE'));
    const req = createReq('token');
    const res = await GET(req);
    expect(res.status).toBe(500);
  });
});
