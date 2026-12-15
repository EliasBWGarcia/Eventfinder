import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

// Each user has one profile document: users/{uid}.
export async function getProfile(uid) {
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : {};
}

// merge keeps other fields on the profile that we add later.
export function saveProfile(uid, { firstName, lastName }) {
  return setDoc(
    doc(db, "users", uid),
    { firstName, lastName },
    { merge: true },
  );
}
