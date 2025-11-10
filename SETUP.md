# MindMyst Setup Guide

## Fixed Issues

1. ✅ Created missing `.env` file with proper configuration template
2. ✅ Created `assets` folder for app icons and images
3. ✅ Fixed Windows-incompatible npm script (`NODE_ENV=production`)
4. ✅ Removed unused import in GameScreen.js
5. ✅ Added `.gitignore` to protect sensitive files
6. ✅ Created `.env.example` for reference

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables

Edit the `.env` file and add your credentials:

```env
PORT=8080
GEMINI_API_KEY=your_actual_gemini_api_key

# Choose ONE of these options for Firebase:
# Option A (Recommended):
GOOGLE_APPLICATION_CREDENTIALS=C:\\path\\to\\serviceAccount.json

# Option B (Alternative):
# FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
```

### 3. Get Firebase Service Account

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings > Service Accounts
4. Click "Generate New Private Key"
5. Save the JSON file and update the path in `.env`

### 4. Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file

### 5. Add App Assets

Place these files in the `assets/` folder:
- `icon.png` (1024x1024px)
- `splash.png`
- `adaptive-icon.png` (1024x1024px)
- `favicon.png`

Or use placeholder images for testing.

### 6. Run the Backend Server

```bash
npm run dev:server
```

Server will start at `http://localhost:8080`

### 7. Run the Expo App

In a new terminal:

```bash
npm run dev:app
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for web browser
- Scan QR code with Expo Go app on your phone

## Project Structure

```
stitch_mindmyst/
├── app/
│   └── screens/          # React Native screens
├── src/
│   ├── server.js         # Express backend
│   ├── firebaseAdmin.js  # Firebase Admin SDK
│   ├── game.js           # Game logic & Firestore
│   └── gemini.js         # Gemini AI integration
├── assets/               # App icons and images
├── .env                  # Environment variables (DO NOT COMMIT)
└── App.js               # Main app entry point
```

## Troubleshooting

### Backend won't start
- Check that `.env` file exists and has valid credentials
- Verify Firebase service account JSON path is correct
- Ensure Gemini API key is valid

### Expo app won't connect to backend
- Make sure backend is running on port 8080
- Update `EXPO_PUBLIC_API_URL` if needed
- Check firewall settings

### Firebase authentication errors
- Verify service account has proper permissions
- Enable Authentication in Firebase Console
- Enable Firestore Database

## Next Steps

1. Configure Firebase Authentication (Email/Password or Google)
2. Set up Firestore security rules
3. Replace placeholder login with real Firebase auth
4. Add real app icons and splash screen
5. Test mystery generation with Gemini API
