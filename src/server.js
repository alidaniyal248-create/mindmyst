// Express server exposing endpoints for mystery generation, guess submission, leaderboard
// Auth: expects Firebase ID token in Authorization: Bearer <token>

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { verifyIdToken } = require('./firebaseAdmin');
const { generateMystery } = require('./gemini');
const { upsertUser, saveMystery, submitResult, getLeaderboard } = require('./game');

const app = express();
app.use(cors());
app.use(express.json());

// Middleware to verify Firebase ID token when provided
async function authMiddleware(req, res, next) {
  const decoded = await verifyIdToken(req.headers['authorization']);
  if (decoded) {
    req.user = { uid: decoded.uid, email: decoded.email || null, name: decoded.name || null };
  }
  next();
}

app.use(authMiddleware);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

// Generate a new mystery based on difficulty and persist it
app.post('/api/mystery/generate', async (req, res) => {
  try {
    const { difficulty } = req.body || {};
    const mystery = await generateMystery(difficulty);
    const uid = req.user?.uid || null;
    if (uid) {
      await upsertUser({ uid, name: req.user.name, email: req.user.email });
    }
    await saveMystery(mystery, uid);
    // Do not expose the answer to the client; send story and clues only
    res.json({ id: mystery.id, story: mystery.story, clues: mystery.clues, difficulty: mystery.difficulty });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to generate mystery' });
  }
});

// Submit user's guess and record leaderboard entry
app.post('/api/guess/submit', async (req, res) => {
  try {
    if (!req.user?.uid) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const { mysteryId, guess, timeMs } = req.body || {};
    if (!mysteryId || typeof guess !== 'string') {
      return res.status(400).json({ error: 'mysteryId and guess are required' });
    }

    await upsertUser({ uid: req.user.uid, name: req.user.name, email: req.user.email });
    const result = await submitResult({ uid: req.user.uid, mysteryId, guess, timeMs });
    res.json(result); // { correct, points }
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to submit guess' });
  }
});

// Fetch top leaderboard entries
app.get('/api/leaderboard', async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const items = await getLeaderboard(Math.min(limit, 50));
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch leaderboard' });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`MindMyst backend listening on port ${PORT}`);
});


