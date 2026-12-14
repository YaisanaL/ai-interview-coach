import fs from 'fs';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import ApiError from '../utils/ApiError.js';
import { analyzeResume } from './aiService/index.js';

/**
 * Extracts raw text from an uploaded PDF resume.
 */
export const extractTextFromPdf = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const result = await pdfParse(dataBuffer);
    const text = result.text?.trim();

    if (!text || text.length < 20) {
      throw ApiError.badRequest(
        'Could not extract readable text from this PDF. Please upload a text-based (not scanned) resume.'
      );
    }

    return text;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.internal(`Failed to parse PDF: ${error.message}`);
  }
};

/**
 * Runs raw resume text through the AI layer to extract
 * structured skills / projects / education / experience.
 */
export const parseResumeWithAI = async (rawText) => {
  const parsed = await analyzeResume(rawText);

  return {
    skills: Array.isArray(parsed.skills) ? parsed.skills : [],
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    education: Array.isArray(parsed.education) ? parsed.education : [],
    experience: Array.isArray(parsed.experience) ? parsed.experience : [],
    summary: typeof parsed.summary === 'string' ? parsed.summary : '',
  };
};

export default { extractTextFromPdf, parseResumeWithAI };
