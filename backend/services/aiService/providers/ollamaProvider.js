import axios from 'axios';
import env from '../../../config/env.js';
import ApiError from '../../../utils/ApiError.js';

/**
 * Ollama provider - talks to a locally-running Ollama instance.
 * Useful for fully offline development with no external API keys.
 */
const ollamaProvider = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  try {
    const response = await axios.post(
      `${env.OLLAMA_BASE_URL}/api/chat`,
      {
        model: env.OLLAMA_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        stream: false,
        format: jsonMode ? 'json' : undefined,
      },
      { timeout: 60000 }
    );

    return response.data.message?.content ?? '';
  } catch (error) {
    const detail = error.response?.data?.error || error.message;
    throw ApiError.internal(
      `Ollama request failed: ${detail}. Make sure Ollama is running locally (ollama serve).`
    );
  }
};

export default ollamaProvider;
