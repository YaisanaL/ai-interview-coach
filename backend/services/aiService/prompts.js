/**
 * Centralized, high-quality prompt templates for every AI-driven
 * feature in the application. Keeping them here makes it easy to
 * tune behavior without touching business logic.
 */

export const resumeAnalysisPrompt = (rawText) => ({
  systemPrompt: `You are an expert technical recruiter and resume analyst. You extract structured information from raw resume text with high precision. You never invent information that is not present in the text. If a field cannot be determined, return an empty string or empty array for it. You always respond with strictly valid JSON matching the requested schema, and nothing else.`,
  userPrompt: `Analyze the following resume text and extract structured data.

Return JSON with EXACTLY this shape:
{
  "skills": ["string"],
  "projects": [{ "title": "string", "description": "string", "technologies": ["string"] }],
  "education": [{ "institution": "string", "degree": "string", "field": "string", "year": "string" }],
  "experience": [{ "company": "string", "role": "string", "duration": "string", "description": "string" }],
  "summary": "A 2-3 sentence professional summary of this candidate"
}

RESUME TEXT:
"""
${rawText.slice(0, 12000)}
"""`,
});

export const generateQuestionPrompt = ({ jobRole, difficulty, resumeSummary, skills, history, questionNumber, maxQuestions }) => ({
  systemPrompt: `You are a senior technical interviewer conducting a realistic, professional mock interview for the role of "${jobRole}" at "${difficulty}" difficulty. You ask exactly ONE question at a time. Questions should build naturally on the candidate's resume and prior answers. Mix technical, behavioral, and situational questions appropriately for the role. Never repeat a question already asked. Always respond with strictly valid JSON, nothing else.`,
  userPrompt: `Candidate resume summary: ${resumeSummary || 'Not provided'}
Candidate skills: ${(skills || []).join(', ') || 'Not provided'}

This is question ${questionNumber} of ${maxQuestions}.

Previous questions asked (do not repeat):
${history.length ? history.map((h, i) => `${i + 1}. ${h}`).join('\n') : 'None yet - this is the first question.'}

Generate the next interview question now.

Return JSON with EXACTLY this shape:
{
  "question": "the interview question text",
  "questionType": "technical" | "behavioral" | "situational"
}`,
});

export const evaluateAnswerPrompt = ({ jobRole, difficulty, question, answer }) => ({
  systemPrompt: `You are an expert interview evaluator for the role of "${jobRole}" at "${difficulty}" difficulty. You provide fair, constructive, and specific evaluations of interview answers. Scores are on a 0-10 scale where 0 is no answer/completely wrong and 10 is exceptional. Be honest but encouraging. Always respond with strictly valid JSON, nothing else.`,
  userPrompt: `Question asked: "${question}"

Candidate's answer: "${answer || '(No answer provided)'}"

Evaluate this answer. Return JSON with EXACTLY this shape:
{
  "technicalScore": 0-10,
  "communicationScore": 0-10,
  "problemSolvingScore": 0-10,
  "confidenceScore": 0-10,
  "feedback": "2-3 sentences of specific, constructive feedback on this answer",
  "strengths": ["short phrase", "short phrase"],
  "weaknesses": ["short phrase", "short phrase"]
}`,
});

export const followUpQuestionPrompt = ({ jobRole, question, answer }) => ({
  systemPrompt: `You are a senior technical interviewer for the role of "${jobRole}". Based on a candidate's answer, decide whether a natural, probing follow-up question would add value. Always respond with strictly valid JSON, nothing else.`,
  userPrompt: `Original question: "${question}"
Candidate's answer: "${answer}"

Decide if a follow-up question is warranted (e.g. the answer was vague, surface-level, or opens an interesting thread worth probing).

Return JSON with EXACTLY this shape:
{
  "shouldFollowUp": true | false,
  "followUpQuestion": "the follow-up question text, or empty string if shouldFollowUp is false"
}`,
});

export const finalReportPrompt = ({ jobRole, difficulty, qaHistory }) => ({
  systemPrompt: `You are a senior hiring manager writing a final interview performance report for the role of "${jobRole}" at "${difficulty}" difficulty. You synthesize an entire interview transcript into an honest, actionable, and encouraging report. Always respond with strictly valid JSON, nothing else.`,
  userPrompt: `Full interview transcript with per-question evaluations:
${JSON.stringify(qaHistory, null, 2)}

Synthesize this into a final report. Return JSON with EXACTLY this shape:
{
  "scores": {
    "technical": 0-10,
    "communication": 0-10,
    "problemSolving": 0-10,
    "confidence": 0-10,
    "overall": 0-10
  },
  "strengths": ["specific strength observed across the interview", "..."],
  "weaknesses": ["specific weakness observed across the interview", "..."],
  "improvementSuggestions": ["concrete, actionable suggestion", "..."],
  "summary": "A 3-4 sentence overall summary of the candidate's performance and readiness for this role"
}`,
});
