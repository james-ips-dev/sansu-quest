// /src/config/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "your-api-key" &&
  firebaseConfig.projectId
);

const existingDefault = getApps().find((a) => a.name === "[DEFAULT]");
export const app = existingDefault || initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Secondary App ONLY for Parent creating Child accounts without losing Parent session
const existingWorker = getApps().find((a) => a.name === "ChildCreationWorker");
const secondaryApp = existingWorker || initializeApp(firebaseConfig, "ChildCreationWorker");
const secondaryAuth = getAuth(secondaryApp);

export async function createChildAuthAccount(aliasEmail, pinPassword) {
  const userCredential = await createUserWithEmailAndPassword(secondaryAuth, aliasEmail, pinPassword);
  const childUid = userCredential.user.uid;
  await signOut(secondaryAuth);
  return childUid;
}

export function generateChildAliasEmail(username, parentUid) {
  const cleanUsername = String(username || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const parentShortUid = String(parentUid || "").slice(0, 6).toLowerCase();
  return `${cleanUsername}.${parentShortUid}@child.sansuquest.local`;
}
