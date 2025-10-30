import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// Initialize Firebase Admin SDK
const firebaseAdminConfig = {
  projectId: process.env.FIREBASE_PROJECT_ID || "tlwc-a3a85",
};

// Only initialize if not already initialized and credentials are available
if (!getApps().length) {
  try {
    // Check if we have all required environment variables
    if (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
      // Handle the private key - it might come with escaped newlines or actual newlines
      let privateKey = process.env.FIREBASE_PRIVATE_KEY;
      
      // If the private key is wrapped in quotes, remove them
      if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
        privateKey = privateKey.slice(1, -1);
      }
      
      // Replace escaped newlines with actual newlines
      privateKey = privateKey.replace(/\\n/g, '\n');
      
      initializeApp({
        credential: cert({
          projectId: firebaseAdminConfig.projectId,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: privateKey,
        }),
      });
    } else {
      console.warn('Firebase Admin credentials not found in environment variables. Admin features will be disabled.');
      // Initialize with minimal config for development
      initializeApp({
        projectId: firebaseAdminConfig.projectId,
      });
    }
  } catch (error) {
    console.error('Failed to initialize Firebase Admin:', error);
    // Initialize with minimal config as fallback
    initializeApp({
      projectId: firebaseAdminConfig.projectId,
    });
  }
}

export const adminAuth = getAuth();
export const adminDb = getFirestore();