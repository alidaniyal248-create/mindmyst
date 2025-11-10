const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Exclude backend files from Metro bundler
config.resolver.blockList = [
  /src\/server\.js$/,
  /src\/firebaseAdmin\.js$/,
  /src\/game\.js$/,
  /src\/gemini\.js$/,
  /src\/firebaseClient\.example\.js$/,
];

module.exports = config;
