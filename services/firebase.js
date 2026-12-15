// Samler Firebase-klientens opsætning ét sted.
// Resten af appen importerer `db`, `auth` og `storage` herfra og ser aldrig selve opsætningen.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getStorage } from "firebase/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Værdierne kommer fra .env. Expo indsætter kun EXPO_PUBLIC_-variabler,
// og kun når de er skrevet helt ud som process.env.NAVN (ingen destructuring).
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Genbrug appen, hvis den allerede findes (fx efter en hot reload),
// ellers fejler initializeApp med "duplicate-app".
const isFirstLoad = getApps().length === 0;
const app = isFirstLoad ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

// AsyncStorage holder brugeren logget ind, efter appen er lukket.
// initializeAuth må kun køre én gang, så en hot reload genbruger den eksisterende auth.
export const auth = isFirstLoad
  ? initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    })
  : getAuth(app);

export const storage = getStorage(app);
