import axios from 'axios';
import env from '../../../config/env.js';
import ApiError from '../../../utils/ApiError.js';

const CLAUDE_URL = 'https://api.anthropic.com/v1/messages';

/**
 * Anthropic Claude provider.
 * Note: instructs the model to return raw JSON (no markdown fences)
 * since Claude's messages API has no native json_object mode.
 */
const claudeProvider = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  if (!env.CLAUDE_API_KEY) {
    throw ApiError.internal('CLAUDE_API_KEY is not configured on the server.');
  }

  const finalSystemPrompt = jsonMode
    ? `${systemPrompt}\n\nIMPORTANT: Respond ONLY with valid raw JSON. No markdown code fences, no preamble, no explanation.`
    : systemPrompt;

  try {
    const response = await axios.post(
      CLAUDE_URL,
      {
        model: env.CLAUDE_MODEL,
        max_tokens: 2000,
        system: finalSystemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      },
      {
        headers: {
          'x-api-key': env.CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    const text = response.data.content?.[0]?.text ?? '';
    return text.replace(/```json|```/g, '').trim();
  } catch (error) {
    const detail = error.response?.data?.error?.message || error.message;
    throw ApiError.internal(`Claude request failed: ${detail}`);
  }
};

export default claudeProvider;
