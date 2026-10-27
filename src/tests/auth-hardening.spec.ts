import { resolveWidgetAccess } from '@/lib/server/widget-access';
import { testAsegoMaster } from '@/app/asego-sandbox/actions';
import { verifySession, getAuthoritativeUser } from '@/lib/server/admin';
import { headers, cookies } from 'next/headers';

/**
 * @fileOverview Authorization Hardening Verification (Step 2)
 */

const mockQuery = {
  where: jest.fn().mockReturnThis(),
  limit: jest.fn().mockReturnThis(),
  get: jest.fn()
};

const mockDoc = {
  get: jest.fn(),
  set: jest.fn()
};

jest.mock('@/lib/server/admin', () => ({
  adminDb: {
    collection: jest.fn().mockImplementation(() => mockQuery),
    doc: jest.fn().mockImplementation(() => mockDoc),
  },
  verifySession: jest.fn(),
  getAuthoritativeUser: jest.fn()
}));

jest.mock('next/headers', () => ({
  headers: jest.fn(),
  cookies: jest.fn()
}));

describe('Step 2: Authorization Hardening', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('F-01: resolveWidgetAccess (Internal Preview)', () => {
    const mockWidgetData = { agencyId: 'AG_123', keyPrefix: '1234567812345678', status: 'active' };
    const mockAgencyData = { status: 'active', allowedDomains: ['example.com'] };

    test('denies internal request missing session token', async () => {
      (headers as jest.Mock).mockResolvedValue(new Map([['sec-fetch-site', 'same-origin']]));
      (cookies as jest.Mock).mockResolvedValue({ get: () => null });
      
      (mockQuery.get as jest.Mock).mockResolvedValueOnce({ empty: false, docs: [{ data: () => mockWidgetData, ref: { set: jest.fn() } }] });
      (mockDoc.get as jest.Mock).mockResolvedValueOnce({ exists: true, data: () => mockAgencyData });

      const res = await resolveWidgetAccess('1234567812345678');
      expect(res.ok).toBe(false);
    });

    test('denies internal request with unauthorized user role', async () => {
      (headers as jest.Mock).mockResolvedValue(new Map([['sec-fetch-site', 'same-origin']]));
      (cookies as jest.Mock).mockResolvedValue({ get: () => ({ value: 'valid-token' }) });
      
      (verifySession as jest.Mock).mockResolvedValue({ uid: 'user_1' });
      (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'agency_staff', agencyId: 'AG_OTHER', status: 'active' });

      (mockQuery.get as jest.Mock).mockResolvedValueOnce({ empty: false, docs: [{ data: () => mockWidgetData, ref: { set: jest.fn() } }] });
      (mockDoc.get as jest.Mock).mockResolvedValueOnce({ exists: true, data: () => mockAgencyData });

      const res = await resolveWidgetAccess('1234567812345678');
      expect(res.ok).toBe(false);
    });

    test('allows internal request for platform admin', async () => {
      (headers as jest.Mock).mockResolvedValue(new Map([['sec-fetch-site', 'same-origin']]));
      (cookies as jest.Mock).mockResolvedValue({ get: () => ({ value: 'admin-token' }) });
      
      (verifySession as jest.Mock).mockResolvedValue({ uid: 'admin_1' });
      (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'admin', status: 'active' });

      (mockQuery.get as jest.Mock).mockResolvedValueOnce({ empty: false, docs: [{ data: () => mockWidgetData, ref: { set: jest.fn() } }] });
      (mockDoc.get as jest.Mock).mockResolvedValueOnce({ exists: true, data: () => mockAgencyData });

      const res = await resolveWidgetAccess('1234567812345678');
      expect(res.ok).toBe(true);
    });
  });

  describe('F-05: Asego Sandbox Actions', () => {
    const originalEnv = process.env.UTSAVS_INTERNAL_DEBUG;

    afterAll(() => {
      process.env.UTSAVS_INTERNAL_DEBUG = originalEnv;
    });

    test('rejects sandbox action when debug flag is disabled', async () => {
      process.env.UTSAVS_INTERNAL_DEBUG = 'false';
      await expect(testAsegoMaster('category')).rejects.toThrow('NOT_ENABLED');
    });

    test('rejects sandbox action for non-admin user even if debug is on', async () => {
      process.env.UTSAVS_INTERNAL_DEBUG = 'true';
      (headers as jest.Mock).mockResolvedValue(new Map());
      (cookies as jest.Mock).mockResolvedValue({ get: () => ({ value: 'staff-token' }) });
      
      (verifySession as jest.Mock).mockResolvedValue({ uid: 'user_1' });
      (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'agency_owner', status: 'active' });

      await expect(testAsegoMaster('category')).rejects.toThrow('UNAUTHORIZED');
    });

    test('fails closed with DISABLED error for authorized admin', async () => {
      process.env.UTSAVS_INTERNAL_DEBUG = 'true';
      (headers as jest.Mock).mockResolvedValue(new Map());
      (cookies as jest.Mock).mockResolvedValue({ get: () => ({ value: 'admin-token' }) });
      
      (verifySession as jest.Mock).mockResolvedValue({ uid: 'admin_1' });
      (getAuthoritativeUser as jest.Mock).mockResolvedValue({ role: 'admin', status: 'active' });

      await expect(testAsegoMaster('category')).rejects.toThrow('EXTERNAL_REQUESTS_DISABLED');
    });
  });
});