import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBpj9KCZomtTJr1bYTNTfWcXsXM3_b2ugA",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "tlwc-a3a85.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "tlwc-a3a85",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "tlwc-a3a85.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "659402069575",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:659402069575:web:fdd0baa285aaa118310362",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-8Q01HGS1QH"
};

// Initialize Firebase (check if already initialized to prevent duplicate app error)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics conditionally (disabled in development to avoid HMR issues)
let analyticsPromise: Promise<any> | null = null;

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  analyticsPromise = (async () => {
    try {
      const { getAnalytics, isSupported } = await import('firebase/analytics');
      const supported = await isSupported();
      return supported ? getAnalytics(app) : null;
    } catch (error) {
      console.warn('Analytics initialization failed:', error);
      return null;
    }
  })();
}

export const analytics = analyticsPromise;

export default app;