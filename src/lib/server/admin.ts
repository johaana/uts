import 'server-only';
import * as admin from 'firebase-admin';
import type { Firestore } from 'firebase-admin/firestore';
import type { Auth } from 'firebase-admin/auth';

/**
 * Server-authoritative Firebase Admin initialisation.
 * Production fails LOUDLY if credentials are missing. Only the Next.js build
 * phase (static analysis) may continue without them.
 */
const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';
const isProd = process.env.NODE_ENV === 'production';

function initializeAdmin() {
  if (admin.apps.length) return admin.app();

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    if (isProd && !isBuildPhase) {
      throw new Error(
        'CRITICAL_CONFIG_ERROR: Firebase Admin credentials missing. ' +
        'Check FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY.'
      );
    }
    console.warn('FIREBASE_ADMIN_NOTICE: credentials missing (non-production or build phase). Server actions will fail until configured.');
    return null;
  }

  try {
    return admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin init failed:', error?.message);
    if (isProd && !isBuildPhase) throw new Error('CRITICAL_CONFIG_ERROR: Firebase Admin failed to initialise.');
    return null;
  }
}

const app = initializeAdmin();

export const adminDb: Firestore = app ? app.firestore() : (null as any);
export const adminAuth: Auth = app ? app.auth() : (null as any);

/** Verifies a client ID token. checkRevoked=true so revoked sessions fail immediately. */
export async function verifySession(idToken: string) {
  if (!idToken) throw new Error('UNAUTHORIZED: Session token missing.');
  if (!adminAuth) throw new Error('INTERNAL_ERROR: Auth service unavailable.');
  try {
    return await adminAuth.verifyIdToken(idToken, true);
  } catch {
    throw new Error('UNAUTHORIZED: Invalid or revoked session.');
  }
}

/** Resolves authoritative user metadata from Firestore. */
export async function getAuthoritativeUser(uid: string) {
  if (!adminDb) throw new Error('INTERNAL_ERROR: Database unavailable.');
  const userDoc = await adminDb.collection('users').doc(uid).get();
  if (!userDoc.exists) throw new Error('UNAUTHORIZED: Identity record not found.');
  return userDoc.data()!;
}
