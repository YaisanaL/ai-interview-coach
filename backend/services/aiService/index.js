import env from '../../config/env.js';
import ApiError from '../../utils/ApiError.js';
import groqProvider from './providers/groqProvider.js';
import openaiProvider from './providers/openaiProvider.js';
import claudeProvider from './providers/claudeProvider.js';
import geminiProvider from './providers/geminiProvider.js';
import ollamaProvider from './providers/ollamaProvider.js';
import {
  resumeAnalysisPrompt,
  generateQuestionPrompt,
  evaluateAnswerPrompt,
  followUpQuestionPrompt,
  finalReportPrompt,
} from './prompts.js';

/**
 * Provider registry. Adding a new AI provider only requires:
 *   1. Creating providers/<name>Provider.js implementing the same interface
 *   2. Registering it here
 * No other code in the app needs to change.
 */
const providers = {
  groq: groqProvider,
  openai: openaiProvider,
  claude: claudeProvider,
  gemini: geminiProvider,
  ollama: ollamaProvider,
};

const getProvider = () => {
  const provider = providers[env.AI_PROVIDER];
  if (!provider) {
    throw ApiError.internal(
      `Unknown AI_PROVIDER "${env.AI_PROVIDER}". Valid options: ${Object.keys(providers).join(', ')}`
    );
  }
  return provider;
};

/**
 * Safely parses AI JSON responses, stripping common formatting issues
 * (markdown fences, leading/trailing whitespace) before parsing.
 */
const parseJsonResponse = (raw) => {
  const cleaned = raw
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    throw ApiError.internal(`AI provider returned invalid JSON: ${error.message}`);
  }
};

const runPrompt = async ({ systemPrompt, userPrompt, jsonMode = true }) => {
  const provider = getProvider();
  const raw = await provider({ systemPrompt, userPrompt, jsonMode });
  return jsonMode ? parseJsonResponse(raw) : raw;
};

export const analyzeResume = async (rawText) => {
  const { systemPrompt, userPrompt } = resumeAnalysisPrompt(rawText);
  return runPrompt({ systemPrompt, userPrompt });
};

export const generateNextQuestion = async (params) => {
  const { systemPrompt, userPrompt } = generateQuestionPrompt(params);
  return runPrompt({ systemPrompt, userPrompt });
};

export const evaluateAnswer = async (params) => {
  const { systemPrompt, userPrompt } = evaluateAnswerPrompt(params);
  return runPrompt({ systemPrompt, userPrompt });
};

export const checkFollowUp = async (params) => {
  const { systemPrompt, userPrompt } = followUpQuestionPrompt(params);
  return runPrompt({ systemPrompt, userPrompt });
};

export const generateFinalReport = async (params) => {
  const { systemPrompt, userPrompt } = finalReportPrompt(params);
  return runPrompt({ systemPrompt, userPrompt });
};

export default {
  analyzeResume,
  generateNextQuestion,
  evaluateAnswer,
  checkFollowUp,
  generateFinalReport,
};
