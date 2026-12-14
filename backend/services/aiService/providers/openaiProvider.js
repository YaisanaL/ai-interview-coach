import axios from 'axios';
import env from '../../../config/env.js';
import ApiError from '../../../utils/ApiError.js';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

const openaiProvider = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  if (!env.OPENAI_API_KEY) {
    throw ApiError.internal('OPENAI_API_KEY is not configured on the server.');
  }

  try {
    const response = await axios.post(
      OPENAI_URL,
      {
        model: env.OPENAI_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.6,
        response_format: jsonMode ? { type: 'json_object' } : undefined,
      },
      {
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    return response.data.choices?.[0]?.message?.content ?? '';
  } catch (error) {
    const detail = error.response?.data?.error?.message || error.message;
    throw ApiError.internal(`OpenAI request failed: ${detail}`);
  }
};

export default openaiProvider;
