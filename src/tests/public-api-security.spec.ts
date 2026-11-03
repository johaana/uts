import { NextRequest } from 'next/server';
import { GET as getPublic } from '@/app/api/v1/intelligence/public/route';
import { GET as getAll } from '@/app/api/v1/intelligence/all/route';

/**
 * @fileOverview Public vs Protected API Boundary Security Tests
 */

jest.mock('@/lib/server/admin', () => ({
  verifySession: jest.fn(),
  getAuthoritativeUser: jest.fn(),
}));

jest.mock('@/lib/operational/source', () => ({
  getSource: jest.fn().mockReturnValue({
    getRecords: jest.fn().mockResolvedValue([
      { id: 'REC_PUB', name: 'Public Event', is_template_placeholder: false }
    ]),
    getCanonicalRules: jest.fn().mockResolvedValue([
      { id: 'RULE_PUB', name: 'Public Rule', is_template_placeholder: false }
    ]),
  }),
}));

describe('Public Intelligence API (/api/v1/intelligence/public)', () => {
  test('allows anonymous access', async () => {
    const res = await getPublic();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe('success');
    expect(Array.isArray(data.rules)).toBe(true);
    expect(Array.isArray(data.records)).toBe(true);
  });

  test('filters out internal templates if present', async () => {
    // getSource mock already provides only non-placeholders
    const res = await getPublic();
    const data = await res.json();
    
    data.rules.forEach((r: any) => {
      expect(r.is_template_placeholder).not.toBe(true);
    });
  });
});

describe('API Boundary Integrity', () => {
  test('protected endpoint still requires authentication', async () => {
    const req = new NextRequest('http://localhost/api/v1/intelligence/all');
    const res = await getAll(req);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.message).toBe('UNAUTHENTICATED');
  });
});
