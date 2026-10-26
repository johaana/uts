import { authenticatePartnerRequest } from '@/lib/server/api-auth';
import { adminDb } from '@/lib/server/admin';
import { generateWidgetKey } from '@/lib/server/widget-auth';

/**
 * @fileOverview API Authentication Unit Tests
 * 
 * Verifies the security logic of the authenticatePartnerRequest function,
 * including secret validation, agency status, and monthly quotas.
 */

// Mocking the database to isolate auth logic
jest.mock('@/lib/server/admin', () => ({
  adminDb: {
    collection: jest.fn(),
    runTransaction: jest.fn()
  }
}));

describe('authenticatePartnerRequest', () => {
  const mockPublicId = 'test-public-id';
  const { keyPrefix, rawSecret, keyHash } = generateWidgetKey('AG_123');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('rejects missing credentials', async () => {
    const res = await authenticatePartnerRequest(null, null);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(401);
  });

  test('rejects invalid secret', async () => {
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockResolvedValue({
        empty: false,
        docs: [{ data: () => ({ keyHash: 'wrong-hash', status: 'active' }), ref: {} }]
      })
    });

    const res = await authenticatePartnerRequest(keyPrefix, 'wrong-secret');
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(401);
  });

  test('enforces quota limits in transaction', async () => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    
    // Setup the initial record lookup
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockResolvedValue({
        empty: false,
        docs: [{ 
          data: () => ({ keyHash, status: 'active', agencyId: 'AG_123' }), 
          ref: { id: 'W_123' } 
        }]
      })
    });

    // Mock the transaction execution
    (adminDb.runTransaction as jest.Mock).mockImplementation(async (callback) => {
      return callback({
        get: jest.fn().mockResolvedValue({
          data: () => ({ 
            loads: { [currentMonth]: 5001 }, 
            monthlyQuota: 5000,
            agencyId: 'AG_123'
          }),
          exists: true,
          id: 'W_123'
        })
      });
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(429);
      expect(res.error).toContain('quota exceeded');
    }
  });

  test('fails closed on suspended agency', async () => {
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockResolvedValue({
        empty: false,
        docs: [{ 
          data: () => ({ keyHash, status: 'active', agencyId: 'AG_SUSPENDED' }), 
          ref: { id: 'W_123' } 
        }]
      })
    });

    (adminDb.runTransaction as jest.Mock).mockImplementation(async (callback) => {
      return callback({
        get: jest.fn().mockImplementation((ref: any) => {
          if (ref.path === 'agencies/AG_SUSPENDED') {
            return Promise.resolve({ exists: true, data: () => ({ status: 'suspended' }) });
          }
          return Promise.resolve({ exists: true, data: () => ({ agencyId: 'AG_SUSPENDED', loads: {} }) });
        })
      });
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(403);
  });
});
