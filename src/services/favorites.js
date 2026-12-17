// Gemmer, fjerner og henter brugerens favoritter i Firestore.
// En favorit ligger i users/{uid}/favorites/{eventId}, så hver bruger kun ser sine egne.
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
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

// Henter én favorit. Returnerer null, hvis brugeren ikke har gemt eventet.
export async function getFavorite(uid, eventId) {
  const snapshot = await getDoc(favoriteRef(uid, eventId));
  return snapshot.exists() ? snapshot.data() : null;
}

// Gemmer brugerens note på en favorit. updateDoc ændrer kun note-feltet.
export function saveNote(uid, eventId, note) {
  return updateDoc(favoriteRef(uid, eventId), { note });
}

// Lytter på brugerens favoritter, nyeste først.
// callback kaldes med hele listen med det samme og igen, hver gang en favorit gemmes eller fjernes.
// Returnerer en funktion, der stopper lytteren. Den skal kaldes, når skærmen lukker.
export function listenToFavorites(uid, callback) {
  const favoritesQuery = query(
    collection(db, "users", uid, "favorites"),
    orderBy("savedAt", "desc"),
  );

  return onSnapshot(
    favoritesQuery,
    (snapshot) => {
      const favorites = snapshot.docs.map((favorite) => ({
        id: favorite.id,
        ...favorite.data(),
      }));
      callback(favorites);
    },
    (err) => {
      console.warn("Could not listen to favorites:", err.message);
      // Giver en tom liste videre, så Gemte ikke bliver ved med at vise spinneren.
      callback([]);
    },
  );
}
