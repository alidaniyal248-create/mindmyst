// Gemini API integration using @google/generative-ai
// Exports: generateMystery(difficulty) -> { id, story, clues[], answer, difficulty }

const { GoogleGenerativeAI } = require('@google/generative-ai');
const crypto = require('crypto');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

function getModel() {
  if (!GEMINI_API_KEY) {
    throw new Error('Missing GEMINI_API_KEY. Add it to your .env file.');
  }
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  // gemini-1.5-flash is fast and affordable; adjust if you need higher quality.
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
}

function buildPrompt(difficulty) {
  const safeDifficulty = ['easy', 'medium', 'hard'].includes(String(difficulty).toLowerCase())
    ? difficulty.toLowerCase()
    : 'easy';

  return `You are a game content generator. Create a short, engaging detective mystery for a mobile game.
Return ONLY strict JSON with keys: story (string), clues (array of 3 concise strings), answer (one-word or short phrase), difficulty (one of: easy, medium, hard).

Constraints:
- Difficulty: ${safeDifficulty}
- Keep story under 120 words.
- Make clues fair and solvable without external knowledge.
- answer should be lowercase and succinct.
`;
}

async function generateMystery(difficulty) {
  const model = getModel();
  const prompt = buildPrompt(difficulty);

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.8,
    },
  });

  const text = result?.response?.text?.() ?? '';
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new Error('Gemini response was not valid JSON.');
  }

  if (!data || typeof data.story !== 'string' || !Array.isArray(data.clues) || typeof data.answer !== 'string') {
    throw new Error('Gemini response missing required fields.');
  }

  const mystery = {
    id: crypto.randomUUID(),
    story: data.story.trim(),
    clues: data.clues.slice(0, 3).map((c) => String(c).trim()),
    answer: String(data.answer).trim().toLowerCase(),
    difficulty: ['easy', 'medium', 'hard'].includes(String(data.difficulty).toLowerCase())
      ? String(data.difficulty).toLowerCase()
      : (['easy', 'medium', 'hard'].includes(String(difficulty).toLowerCase()) ? String(difficulty).toLowerCase() : 'easy'),
    createdAt: Date.now(),
  };

  return mystery;
}

module.exports = {
  generateMystery,
};


