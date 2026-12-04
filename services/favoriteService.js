// Reads the user's saved places and collections.
//
// Not connected yet: each user's favorites will live in Firestore, which needs
// login (Firebase Auth) first. Until then these return empty lists, so the
// Saved screen shows its empty state. Only this file changes when Firestore is added.
//
// A favorite is an event in the shared event format (see normalizeEvents.js),
// plus an optional `collectionName`:
//   { id, title, category, startDate, endDate, location: { name, address, ... }, collectionName }
//
// A collection is: { id, name, category, placeCount }

export async function getFavorites() {
  return [];
}

export async function getCollections() {
  return [];
}
