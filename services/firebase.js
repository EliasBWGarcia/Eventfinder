// Keeps the Firebase client configuration in one place.
// The rest of the app imports `db` from here and never sees the config itself.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth} from "firebase/auth"

// The values come from .env. Expo only inlines EXPO_PUBLIC_ variables,
// and only when written out in full as process.env.NAME (no destructuring).
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Reuse the app if it already exists (e.g. after a hot reload),
// otherwise initializeApp fails with "duplicate-app".
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app)

// Auth is postponed. When login is added, use initializeAuth with
// getReactNativePersistence(AsyncStorage) so the user stays logged in:
// https://expo.fyi/firebase-js-auth-setup
