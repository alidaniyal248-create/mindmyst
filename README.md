# MindMyst Backend (Firebase + Gemini)

Express backend that powers your MindMyst app with Firebase Admin (Firestore + Auth verification) and Gemini API content generation.

## Setup

1) Node and dependencies

```bash
npm install
```

2) Environment variables

Create a `.env` in the project root:

```
PORT=8080
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
# One of the following for Firebase Admin credentials:
# Option A: Point to a service account JSON file (recommended)
GOOGLE_APPLICATION_CREDENTIALS=C:\\path\\to\\serviceAccount.json
# Option B: Inline the JSON (stringify the entire service account JSON)
# FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
```

3) Firebase Console
- Enable Authentication (Email/Password and/or Google).
- Create Cloud Firestore in Native mode.
- No special indexes required for the provided queries.

4) Run the server

```bash
npm run dev
```

Default base URL: `http://localhost:8080`

## Data Model (Firestore)
- `users/{uid}`: `{ id, name, email, score, createdAt, updatedAt }`
- `mysteries/{id}`: `{ id, story, clues[3], answer, difficulty, createdAt, ownerUid }`
- `leaderboard/{autoId}`: `{ userId, mysteryId, points, correct, timeMs, createdAt }`

## API

All requests accept/return JSON. Authenticated requests expect `Authorization: Bearer <Firebase ID Token>`.

- POST `/api/mystery/generate`
  - body: `{ difficulty: 'easy' | 'medium' | 'hard' }`
  - returns: `{ id, story, clues, difficulty }`
  - Notes: Persists the mystery (answer is stored server-side, not returned).

- POST `/api/guess/submit`
  - auth required
  - body: `{ mysteryId: string, guess: string, timeMs?: number }`
  - returns: `{ correct: boolean, points: number }`
  - Notes: Writes a leaderboard entry and increments user score when correct.

- GET `/api/leaderboard?limit=20`
  - returns: `{ items: Array<LeaderboardEntry> }`
  - Sorted by `points desc`, `timeMs asc`.

## Frontend (React/React Native) usage

Use `src/firebaseClient.example.js` as a reference for:
- Initializing Firebase
- Email/Password or Google sign-in
- Calling backend endpoints with the Firebase ID token

Example flow:
1. User chooses difficulty -> call `apiGenerateMystery(difficulty)` -> display story + clues
2. Start timer; user submits guess -> `apiSubmitGuess({ mysteryId, guess, timeMs })`
3. Show result and points; update leaderboard view with `apiGetLeaderboard()`

## Security Notes
- Do not expose `GEMINI_API_KEY` or service account JSON to the client.
- Keep answers server-side. Only return story + clues to clients.
- Verify Firebase ID tokens on requests that mutate user data.

## Troubleshooting
- 401 on guess submit: ensure the client includes a valid Firebase ID token.
- Firestore permission errors in dev: if using the Admin SDK, rules are bypassed on the server. Make sure service account is valid.
- Gemini errors: verify `GEMINI_API_KEY` and network egress.


