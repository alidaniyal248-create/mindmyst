// Game logic and Firestore access helpers

const { db } = require('./firebaseAdmin');

const USERS = 'users';
const MYSTERIES = 'mysteries';
const LEADERBOARD = 'leaderboard';

async function upsertUser({ uid, name, email }) {
  const ref = db.collection(USERS).doc(uid);
  const existing = await ref.get();
  if (existing.exists) {
    await ref.set(
      {
        name: name ?? existing.data().name ?? null,
        email: email ?? existing.data().email ?? null,
        updatedAt: Date.now(),
      },
      { merge: true }
    );
  } else {
    await ref.set({
      id: uid,
      name: name ?? null,
      email: email ?? null,
      score: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  }
}

async function saveMystery(mystery, ownerUid) {
  const ref = db.collection(MYSTERIES).doc(mystery.id);
  await ref.set({
    ...mystery,
    ownerUid: ownerUid ?? null,
  });
}

async function getMysteryById(mysteryId) {
  const snap = await db.collection(MYSTERIES).doc(mysteryId).get();
  return snap.exists ? snap.data() : null;
}

function computeScore(difficulty, correct, timeMs) {
  if (!correct) return 0;
  const base = difficulty === 'hard' ? 50 : difficulty === 'medium' ? 30 : 15;
  const speedBonus = Math.max(0, 20 - Math.floor((timeMs || 0) / 5000)); // up to +20 for speed
  return base + speedBonus;
}

async function submitResult({ uid, mysteryId, guess, timeMs }) {
  const mystery = await getMysteryById(mysteryId);
  if (!mystery) {
    throw new Error('Mystery not found');
  }
  const normalizedGuess = String(guess || '').trim().toLowerCase();
  const correct = normalizedGuess && normalizedGuess === mystery.answer;
  const points = computeScore(mystery.difficulty, correct, timeMs);

  const leaderboardEntry = {
    userId: uid,
    mysteryId,
    correct,
    points,
    timeMs: timeMs || null,
    createdAt: Date.now(),
  };

  // Create a new leaderboard doc
  await db.collection(LEADERBOARD).add(leaderboardEntry);

  // Increment user total score
  if (points > 0) {
    const userRef = db.collection(USERS).doc(uid);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(userRef);
      const curr = snap.exists ? snap.data().score || 0 : 0;
      tx.set(userRef, { score: curr + points, updatedAt: Date.now() }, { merge: true });
    });
  }

  return { correct, points };
}

async function getLeaderboard(limit = 20) {
  // Top by points desc, faster solves first (tie-breaker)
  const snap = await db
    .collection(LEADERBOARD)
    .orderBy('points', 'desc')
    .orderBy('timeMs', 'asc')
    .limit(limit)
    .get();

  const items = [];
  snap.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
  return items;
}

module.exports = {
  upsertUser,
  saveMystery,
  getMysteryById,
  submitResult,
  getLeaderboard,
};


