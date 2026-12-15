import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";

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

// Uploads the photo to profile-images/{uid}.jpg in Storage
// and saves the file name on the profile.
export async function uploadProfilePhoto(uid, imageUri) {
  const fileName = `${uid}.jpg`;

  // Read the photo from the phone as a blob, which Storage can upload.
  const response = await fetch(imageUri);
  const blob = await response.blob();
  await uploadBytes(ref(storage, `profile-images/${fileName}`), blob);

  await setDoc(
    doc(db, "users", uid),
    { photoFileName: fileName },
    { merge: true },
  );
}

// Gets a link to the photo that the Image component can show.
export function getProfilePhotoUrl(fileName) {
  return getDownloadURL(ref(storage, `profile-images/${fileName}`));
}
