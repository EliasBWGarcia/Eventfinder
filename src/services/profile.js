import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";

export async function getProfile(uid) {
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : {};
}

// merge bevarer andre felter på profilen, som vi tilføjer senere.
export function saveProfile(uid, { firstName, lastName, birthday }) {
  return setDoc(
    doc(db, "users", uid),
    { firstName, lastName, birthday },
    { merge: true },
  );
}

export async function uploadProfilePhoto(uid, imageUri) {
  const fileName = `${uid}.jpg`;

  const response = await fetch(imageUri);
  const blob = await response.blob();
  // På iOS har en lokal fil ingen type, og storage.rules afviser alt, der ikke er et billede.
  await uploadBytes(ref(storage, `profile-images/${fileName}`), blob, {
    contentType: "image/jpeg",
  });

  await setDoc(
    doc(db, "users", uid),
    { photoFileName: fileName },
    { merge: true },
  );
}

export function getProfilePhotoUrl(fileName) {
  return getDownloadURL(ref(storage, `profile-images/${fileName}`));
}
