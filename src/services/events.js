import { collection, doc, getDoc, getDocs } from "firebase/firestore";

import { db } from "./firebase";

function toAppEvent(snapshot) {
  return { id: snapshot.id, ...snapshot.data() };
}

export async function getEvents() {
  const snapshot = await getDocs(collection(db, "events"));
  return snapshot.docs.map(toAppEvent);
}

// Henter ét event ud fra dets id. Returnerer null, hvis det ikke findes (fx hvis det er overstået).
export async function getEvent(eventId) {
  const snapshot = await getDoc(doc(db, "events", eventId));
  return snapshot.exists() ? toAppEvent(snapshot) : null;
}
