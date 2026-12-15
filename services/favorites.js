// Gemmer og fjerner brugerens favoritter i Firestore.
// En favorit ligger i users/{uid}/favorites/{eventId}, så hver bruger kun ser sine egne.
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// Stien til én favorit. Eventets id bruges som dokumentets id,
// så det samme event ikke kan gemmes to gange.
function favoriteRef(uid, eventId) {
  return doc(db, "users", uid, "favorites", eventId);
}

// Gemmer en kopi af de felter, Gemte-listen skal vise,
// så listen ikke behøver at hente hvert event for sig.
export function addFavorite(uid, event) {
  return setDoc(favoriteRef(uid, event.id), {
    title: event.title,
    category: event.category,
    location: event.location,
    startsAt: event.startsAt,
    // Tidspunktet sættes af Firestore, ikke af telefonens ur.
    savedAt: serverTimestamp(),
  });
}

export function removeFavorite(uid, eventId) {
  return deleteDoc(favoriteRef(uid, eventId));
}

// True, hvis brugeren allerede har gemt eventet.
export async function isFavorite(uid, eventId) {
  const snapshot = await getDoc(favoriteRef(uid, eventId));
  return snapshot.exists();
}
