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

function favoriteRef(uid, eventId) {
  return doc(db, "users", uid, "favorites", eventId);
}

export function addFavorite(uid, event) {
  return setDoc(favoriteRef(uid, event.id), {
    title: event.title,
    category: event.category,
    location: event.location,
    startsAt: event.startsAt,
    savedAt: serverTimestamp(),
  });
}

export function removeFavorite(uid, eventId) {
  return deleteDoc(favoriteRef(uid, eventId));
}

export async function getFavorite(uid, eventId) {
  const snapshot = await getDoc(favoriteRef(uid, eventId));
  return snapshot.exists() ? snapshot.data() : null;
}

export function saveNote(uid, eventId, note) {
  return updateDoc(favoriteRef(uid, eventId), { note });
}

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
      callback([]);
    },
  );
}
