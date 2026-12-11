// Gets the events shown on the map from the "events" collection in Firestore.
// syncEvents (functions/index.js) fills the collection every morning.
// This is the only file in the app that talks to Firestore about events.
import { collection, getDocs } from "firebase/firestore";

import { db } from "./firebase";

export async function getEvents() {
  const snapshot = await getDocs(collection(db, "events"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
