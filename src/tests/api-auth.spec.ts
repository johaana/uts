import { authenticatePartnerRequest } from '@/lib/server/api-auth';
import { adminDb } from '@/lib/server/admin';
import { generateWidgetKey } from '@/lib/server/widget-auth';

/**
 * @fileOverview API Authentication Unit Tests
 * 
 * Verifies authorization logic, quota enforcement, and infrastructure failures.
 */

// Mocking the database to isolate auth logic
jest.mock('@/lib/server/admin', () => {
  const mockDoc = (id: string) => ({
    id,
    path: `agencies/${id}`,
    get: jest.fn()
  });

  const mockCollection = (name: string) => ({
    where: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    get: jest.fn(),
    doc: jest.fn().mockImplementation(mockDoc)
  });

  return {
    adminDb: {
      collection: jest.fn().mockImplementation(mockCollection),
      runTransaction: jest.fn()
    }
  };
});

describe('authenticatePartnerRequest', () => {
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
        docs: [{ data: () => ({ keyHash, status: 'active' }), ref: {} }]
      })
    });

    const res = await authenticatePartnerRequest(keyPrefix, 'wrong-secret');
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(401);
  });

  test('rejects malformed stored hash', async () => {
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockResolvedValue({
        empty: false,
        docs: [{ data: () => ({ keyHash: 'too-short', status: 'active' }), ref: {} }]
      })
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(401);
  });

  test('fails closed on Firestore infrastructure failure', async () => {
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockRejectedValue(new Error('DATABASE_OFFLINE'))
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(500);
  });

  test('enforces quota limits in transaction', async () => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    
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

    (adminDb.runTransaction as jest.Mock).mockImplementation(async (callback) => {
      return callback({
        get: jest.fn().mockImplementation((ref) => {
          if (ref.id === 'W_123' || !ref.path) {
            return Promise.resolve({
              exists: true,
              id: 'W_123',
              data: () => ({ 
                loads: { [currentMonth]: 5001 }, 
                monthlyQuota: 5000,
                agencyId: 'AG_123'
              })
            });
          }
          return Promise.resolve({ exists: true, data: () => ({ status: 'active' }) });
        }),
        set: jest.fn()
      });
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(429);
    }
  });

  test('fails closed on suspended agency', async () => {
    (adminDb.collection as jest.Mock).mockReturnValue({
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn().mockResolvedValue({
        empty: false,
        docs: [{ data: () => ({ keyHash, status: 'active', agencyId: 'AG_SUSPENDED' }), ref: { id: 'W_123' } }]
      })
    });

    (adminDb.runTransaction as jest.Mock).mockImplementation(async (callback) => {
      return callback({
        get: jest.fn().mockImplementation((ref: any) => {
          if (ref.path === 'agencies/AG_SUSPENDED') {
            return Promise.resolve({ exists: true, data: () => ({ status: 'suspended' }) });
          }
          return Promise.resolve({ exists: true, id: 'W_123', data: () => ({ agencyId: 'AG_SUSPENDED', loads: {} }) });
        }),
        set: jest.fn()
      });
    });

    const res = await authenticatePartnerRequest(keyPrefix, rawSecret);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(403);
  });
});