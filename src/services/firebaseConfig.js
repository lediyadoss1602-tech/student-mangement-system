/**
 * Phase 2 Firebase Configuration Placeholder
 *
 * In Phase 2, replace the environment variable keys below with your
 * Firebase project configuration (stored in .env.local using VITE_FIREBASE_*),
 * and export initialized auth, db (Firestore), storage, and functions instances.
 *
 * Never place Firebase Admin SDK credentials or service account keys here.
 */

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);
