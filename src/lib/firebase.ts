import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
// We prepare Firebase services for seamless future extension in subsequent phases
// while gracefully handling mock/offline mode when credentials are not configured.

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoTouristSafetyKey123456',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'sih-tourist-safety.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'sih-tourist-safety',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'sih-tourist-safety.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '102938475610',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:102938475610:web:abcdef1234567890',
};

export const isFirebaseConfigured = (): boolean => {
  return (
    !!import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_API_KEY !== 'AIzaSyDemoTouristSafetyKey123456'
  );
};

let app: FirebaseApp | null = null;

export const getFirebaseApp = (): FirebaseApp | null => {
  try {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApps()[0];
    }
    return app;
  } catch (error) {
    console.warn('Firebase initialization in mock/safe mode:', error);
    return null;
  }
};

export const isMockMode = import.meta.env.VITE_USE_MOCK_DATA !== 'false';
