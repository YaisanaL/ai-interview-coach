import axios from 'axios';
import env from '../../../config/env.js';
import ApiError from '../../../utils/ApiError.js';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

/**
 * Groq provider - uses OpenAI-compatible chat completions API.
 */
const groqProvider = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  if (!env.GROQ_API_KEY) {
    throw ApiError.internal('GROQ_API_KEY is not configured on the server.');
  }

  try {
    const response = await axios.post(
      GROQ_URL,
      {
        model: env.GROQ_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.6,
        response_format: jsonMode ? { type: 'json_object' } : undefined,
      },
      {
        headers: {
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    return response.data.choices?.[0]?.message?.content ?? '';
  } catch (error) {
    const detail = error.response?.data?.error?.message || error.message;
    throw ApiError.internal(`Groq AI request failed: ${detail}`);
  }
};

export default groqProvider;
