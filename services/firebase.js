// Keeps the Firebase client configuration in one place.
// The rest of the app imports `db`, `auth` and `storage` from here and never sees the config itself.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getStorage } from "firebase/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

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
const isFirstLoad = getApps().length === 0;
const app = isFirstLoad ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

// AsyncStorage keeps the user logged in after the app is closed.
// initializeAuth may only run once, so a hot reload reuses the existing auth.
export const auth = isFirstLoad
  ? initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    })
  : getAuth(app);

export const storage = getStorage(app);
