// Henter de events, der vises på kortet, fra "events"-samlingen i Firestore.
// syncEvents (functions/index.js) fylder samlingen hver morgen.
// Det er den eneste fil i appen, der taler med Firestore om events.
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

import { db } from "./firebase";

// Laver et Firestore-dokument om til et event-objekt med dets id.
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
