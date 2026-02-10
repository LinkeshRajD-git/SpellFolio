/**
 * Firebase Admin SDK Initialization
 * Used for server-side operations in Next.js API routes.
 * Admin SDK bypasses Firestore security rules — correct for API routes.
 */

import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

let app;

if (getApps().length === 0) {
  // Try using service account key from env variable
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    try {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      app = initializeApp({
        credential: cert(serviceAccount),
        projectId: serviceAccount.project_id || 'aipoweredresumebuilder-4ffce',
      });
    } catch (error) {
      console.error('⚠️ Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY:', error.message);
      console.log('⚠️ Falling back to Application Default Credentials...');
      app = initializeApp({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'aipoweredresumebuilder-4ffce',
      });
    }
  } else {
    // Fallback: Application Default Credentials (works on Google Cloud / emulator)
    console.log('ℹ️ No FIREBASE_SERVICE_ACCOUNT_KEY found. Using Application Default Credentials.');
    app = initializeApp({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'aipoweredresumebuilder-4ffce',
    });
  }
} else {
  app = getApps()[0];
}

const adminDb = getFirestore(app);

export { adminDb, FieldValue };