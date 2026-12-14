import { v4 as uuidv4 } from 'uuid';
import InterviewSession from '../models/InterviewSession.js';
import InterviewReport from '../models/InterviewReport.js';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { average, computeOverallScore } from '../utils/scoring.js';
import {
  generateNextQuestion,
  evaluateAnswer,
  checkFollowUp,
  generateFinalReport,
} from './aiService/index.js';

/**
 * Generates and appends the next interview question to a session.
 */
export const addNextQuestion = async (session, resume) => {
  if (session.questions.length >= session.maxQuestions) {
    throw ApiError.badRequest('Maximum number of questions reached for this interview.');
  }

  const history = session.questions.map((q) => q.question);

  const { question, questionType } = await generateNextQuestion({
    jobRole: session.jobRole,
    difficulty: session.difficulty,
    resumeSummary: resume?.parsed?.summary,
    skills: resume?.parsed?.skills,
    history,
    questionNumber: session.questions.length + 1,
    maxQuestions: session.maxQuestions,
  });

  session.questions.push({
    questionId: uuidv4(),
    question,
    questionType: questionType || 'technical',
    answer: '',
    evaluation: {
      technicalScore: null,
      communicationScore: null,
      problemSolvingScore: null,
      confidenceScore: null,
      feedback: '',
      strengths: [],
      weaknesses: [],
    },
    answeredAt: null,
  });

  await session.save();
  return session.questions[session.questions.length - 1];
};

/**
 * Records a candidate's answer, evaluates it via AI, and determines
 * whether a follow-up question should be injected.
 */
export const submitAnswer = async (session, questionId, answerText) => {
  const qa = session.questions.find((q) => q.questionId === questionId);

  if (!qa) {
    throw ApiError.notFound('Question not found in this interview session.');
  }

  qa.answer = answerText;
  qa.answeredAt = new Date();

  const evaluation = await evaluateAnswer({
    jobRole: session.jobRole,
    difficulty: session.difficulty,
    question: qa.question,
    answer: answerText,
  });

  qa.evaluation = {
    technicalScore: evaluation.technicalScore ?? 0,
    communicationScore: evaluation.communicationScore ?? 0,
    problemSolvingScore: evaluation.problemSolvingScore ?? 0,
    confidenceScore: evaluation.confidenceScore ?? 0,
    feedback: evaluation.feedback || '',
    strengths: evaluation.strengths || [],
    weaknesses: evaluation.weaknesses || [],
  };

  let followUp = null;
  if (session.questions.length < session.maxQuestions) {
    try {
      const followUpResult = await checkFollowUp({
        jobRole: session.jobRole,
        question: qa.question,
        answer: answerText,
      });

      if (followUpResult.shouldFollowUp && followUpResult.followUpQuestion) {
        followUp = {
          questionId: uuidv4(),
          question: followUpResult.followUpQuestion,
          questionType: 'followup',
          answer: '',
          evaluation: {
            technicalScore: null,
            communicationScore: null,
            problemSolvingScore: null,
            confidenceScore: null,
            feedback: '',
            strengths: [],
            weaknesses: [],
          },
          answeredAt: null,
        };
        session.questions.push(followUp);
      }
    } catch (error) {
      // Follow-up generation is a nice-to-have; do not fail the whole request.
      followUp = null;
    }
  }

  session.currentQuestionIndex += 1;
  await session.save();

  return { evaluatedQuestion: qa, followUp };
};

/**
 * Finalizes an interview session: generates the AI report,
 * persists it, marks the session completed, and updates user stats.
 */
export const completeInterview = async (session) => {
  const qaHistory = session.questions.map((q) => ({
    question: q.question,
    questionType: q.questionType,
    answer: q.answer,
    evaluation: q.evaluation,
  }));

  const aiReport = await generateFinalReport({
    jobRole: session.jobRole,
    difficulty: session.difficulty,
    qaHistory,
  });

  const technical = aiReport.scores?.technical ?? average(session.questions.map((q) => q.evaluation.technicalScore));
  const communication = aiReport.scores?.communication ?? average(session.questions.map((q) => q.evaluation.communicationScore));
  const problemSolving = aiReport.scores?.problemSolving ?? average(session.questions.map((q) => q.evaluation.problemSolvingScore));
  const confidence = aiReport.scores?.confidence ?? average(session.questions.map((q) => q.evaluation.confidenceScore));
  const overall = aiReport.scores?.overall ?? computeOverallScore({ technical, communication, problemSolving, confidence });

  const report = await InterviewReport.create({
    user: session.user,
    session: session._id,
    jobRole: session.jobRole,
    difficulty: session.difficulty,
    scores: { technical, communication, problemSolving, confidence, overall },
    strengths: aiReport.strengths || [],
    weaknesses: aiReport.weaknesses || [],
    improvementSuggestions: aiReport.improvementSuggestions || [],
    summary: aiReport.summary || '',
    questionCount: session.questions.length,
  });

  session.status = 'completed';
  session.completedAt = new Date();
  await session.save();

  const user = await User.findById(session.user);
  if (user) {
    const newTotal = user.stats.totalInterviews + 1;
    const newAverage =
      Math.round((((user.stats.averageScore * user.stats.totalInterviews) + overall) / newTotal) * 10) / 10;

    user.stats.totalInterviews = newTotal;
    user.stats.averageScore = newAverage;
    user.stats.bestScore = Math.max(user.stats.bestScore, overall);
    user.stats.lastInterviewAt = new Date();
    await user.save();
  }

  return report;
};

export default { addNextQuestion, submitAnswer, completeInterview };
