import axios from 'axios';
import env from '../../../config/env.js';
import ApiError from '../../../utils/ApiError.js';

const geminiProvider = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  if (!env.GEMINI_API_KEY) {
    throw ApiError.internal('GEMINI_API_KEY is not configured on the server.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL}:generateContent?key=${env.GEMINI_API_KEY}`;

  try {
    const response = await axios.post(
      url,
      {
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
          },
        ],
        generationConfig: {
          temperature: 0.6,
          responseMimeType: jsonMode ? 'application/json' : 'text/plain',
        },
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000,
      }
    );

    const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    return text.trim();
  } catch (error) {
    const detail = error.response?.data?.error?.message || error.message;
    throw ApiError.internal(`Gemini request failed: ${detail}`);
  }
};

export default geminiProvider;
