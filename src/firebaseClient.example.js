// Example client-side Firebase Web initialization and auth helpers (to use in your React app)
// - Copy these into your frontend (not used by the Node backend)

import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace these with your Firebase web app config
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function emailPasswordSignIn(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function googleSignIn() {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function getIdToken() {
  const user = auth.currentUser;
  if (!user) return null;
  return await user.getIdToken();
}

// Example calls to backend endpoints
export async function apiGenerateMystery(difficulty) {
  const token = await getIdToken();
  const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8080'}/api/mystery/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ difficulty }),
  });
  if (!res.ok) throw new Error('Failed to generate');
  return await res.json(); // { id, story, clues, difficulty }
}

export async function apiSubmitGuess({ mysteryId, guess, timeMs }) {
  const token = await getIdToken();
  if (!token) throw new Error('Must be signed in');
  const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8080'}/api/guess/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ mysteryId, guess, timeMs }),
  });
  if (!res.ok) throw new Error('Failed to submit guess');
  return await res.json(); // { correct, points }
}

export async function apiGetLeaderboard(limit = 20) {
  const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8080'}/api/leaderboard?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch leaderboard');
  return await res.json(); // { items: [...] }
}


