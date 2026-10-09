import 'server-only';
import * as admin from 'firebase-admin';

/**
 * @fileOverview Server-Authoritative Firebase Admin Initialization
 */

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

function initializeAdmin() {
  if (admin.apps.length) return admin.app();

  // Next.js build phase check - prevent crashing during static generation
  const isBuildTime = process.env.NEXT_PHASE === 'phase-production-build' || process.env.NODE_ENV === 'production' && !projectId;

  if (!projectId || !clientEmail || !privateKey) {
    if (process.env.NODE_ENV === 'production' && !isBuildTime) {
      throw new Error("CRITICAL_CONFIG_ERROR: Firebase Admin credentials missing in production environment.");
    }
    return null;
  }

  try {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin init failed:', error);
    return null;
  }
}

const app = initializeAdmin();

export const adminDb = app ? app.firestore() : (null as any);
export const adminAuth = app ? app.auth() : (null as any);

export async function verifySession(idToken: string) {
  if (!idToken) throw new Error("UNAUTHORIZED: Session token missing.");
  if (!adminAuth) throw new Error("INTERNAL_ERROR: Auth service unavailable.");
  try {
    const decodedToken = await adminAuth.verifyIdToken(idToken, true);
    return decodedToken;
  } catch (error: any) {
    throw new Error("UNAUTHORIZED: Invalid or revoked session.");
  }
}

export async function getAuthoritativeUser(uid: string) {
  if (!adminDb) throw new Error("INTERNAL_ERROR: Database unavailable.");
  const userDoc = await adminDb.collection('users').doc(uid).get();
  if (!userDoc.exists) throw new Error("UNAUTHORIZED: Identity record not found.");
  return userDoc.data()!;
}
