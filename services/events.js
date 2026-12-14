// Gets the events shown on the map from the "events" collection in Firestore.
// syncEvents (functions/index.js) fills the collection every morning.
// This is the only file in the app that talks to Firestore about events.
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

import { db } from "./firebase";

// Turns a Firestore document into an event object with its id.
function toAppEvent(snapshot) {
  return { id: snapshot.id, ...snapshot.data() };
}

export async function getEvents() {
  const snapshot = await getDocs(collection(db, "events"));
  return snapshot.docs.map(toAppEvent);
}

// Gets one event by its id. Returns null if it doesn't exist (e.g. it is over).
export async function getEvent(eventId) {
  const snapshot = await getDoc(doc(db, "events", eventId));
  return snapshot.exists() ? toAppEvent(snapshot) : null;
}
