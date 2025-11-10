// Firebase Admin initialization for server-side operations.
// - Uses service account JSON (recommended) OR GOOGLE_APPLICATION_CREDENTIALS env var
// - Provides Firestore reference and a function to verify Firebase ID tokens

const admin = require('firebase-admin');

// Prefer GOOGLE_APPLICATION_CREDENTIALS pointing to a service account JSON file.
// Alternative: Inline JSON via FIREBASE_SERVICE_ACCOUNT env var (stringified JSON).
function initializeFirebaseAdmin() {
  if (admin.apps.length) {
    return admin.app();
  }

  // Attempt 1: Use GOOGLE_APPLICATION_CREDENTIALS (handled by admin SDK automatically)
  // Attempt 2: Use FIREBASE_SERVICE_ACCOUNT env with inline JSON
  const inlineServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    : null;

  if (inlineServiceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(inlineServiceAccount),
    });
  } else {
    // Falls back to application default credentials (GOOGLE_APPLICATION_CREDENTIALS)
    admin.initializeApp();
  }

  return admin.app();
}

const app = initializeFirebaseAdmin();
const db = admin.firestore();

async function verifyIdToken(authorizationHeader) {
  // Expects header like: "Bearer <Firebase ID Token>"
  if (!authorizationHeader || !authorizationHeader.toLowerCase().startsWith('bearer ')) {
    return null;
  }
  const token = authorizationHeader.slice(7).trim();
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    return decoded; // { uid, email, ... }
  } catch (err) {
    return null;
  }
}

module.exports = {
  admin,
  db,
  verifyIdToken,
};


