import InterviewSession from '../models/InterviewSession.js';
import InterviewReport from '../models/InterviewReport.js';
import Resume from '../models/Resume.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';
import { addNextQuestion, submitAnswer, completeInterview } from '../services/interviewService.js';

// @desc    Start a new interview session and generate the first question
// @route   POST /api/interviews/start
// @access  Private
export const startInterview = asyncHandler(async (req, res) => {
  const { jobRole, difficulty, resumeId, maxQuestions } = req.body;

  let resume = null;
  if (resumeId) {
    resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
  } else {
    resume = await Resume.findOne({ user: req.user._id, isActive: true }).sort({ createdAt: -1 });
  }

  const session = await InterviewSession.create({
    user: req.user._id,
    resume: resume?._id,
    jobRole,
    difficulty: difficulty || 'intermediate',
    maxQuestions: maxQuestions && maxQuestions >= 3 && maxQuestions <= 15 ? maxQuestions : 8,
    status: 'in_progress',
  });

  const firstQuestion = await addNextQuestion(session, resume);

  sendResponse(res, 201, { session, currentQuestion: firstQuestion }, 'Interview started');
});

// @desc    Submit an answer to the current question and get evaluation + next question
// @route   POST /api/interviews/:sessionId/answer
// @access  Private
export const answerQuestion = asyncHandler(async (req, res) => {
  const { sessionId } = req.params;
  const { questionId, answer } = req.body;

  const session = await InterviewSession.findOne({ _id: sessionId, user: req.user._id });
  if (!session) throw ApiError.notFound('Interview session not found.');
  if (session.status !== 'in_progress') {
    throw ApiError.badRequest('This interview session is no longer in progress.');
  }

  const { evaluatedQuestion, followUp } = await submitAnswer(session, questionId, answer);

  const isComplete = session.questions.length >= session.maxQuestions && !followUp;
  let nextQuestion = followUp;

  if (!isComplete && !followUp) {
    const resume = session.resume ? await Resume.findById(session.resume) : null;
    nextQuestion = await addNextQuestion(session, resume);
  }

  sendResponse(
    res,
    200,
    {
      evaluatedQuestion,
      nextQuestion: nextQuestion || null,
      isComplete: session.questions.length >= session.maxQuestions && !nextQuestion,
      questionsAsked: session.questions.length,
      maxQuestions: session.maxQuestions,
    },
    'Answer submitted and evaluated'
  );
});

// @desc    Finalize an interview session and generate the report
// @route   POST /api/interviews/:sessionId/complete
// @access  Private
export const finishInterview = asyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const session = await InterviewSession.findOne({ _id: sessionId, user: req.user._id });
  if (!session) throw ApiError.notFound('Interview session not found.');

  if (session.status === 'completed') {
    const existingReport = await InterviewReport.findOne({ session: session._id });
    return sendResponse(res, 200, { report: existingReport }, 'Interview already completed');
  }

  const report = await completeInterview(session);

  sendResponse(res, 200, { report }, 'Interview completed and report generated');
});

// @desc    Get a single interview session (for resuming / reviewing)
// @route   GET /api/interviews/:sessionId
// @access  Private
export const getSession = asyncHandler(async (req, res) => {
  const session = await InterviewSession.findOne({ _id: req.params.sessionId, user: req.user._id });
  if (!session) throw ApiError.notFound('Interview session not found.');

  sendResponse(res, 200, { session }, 'Session fetched');
});

// @desc    Get all interview sessions for the current user (history)
// @route   GET /api/interviews
// @access  Private
export const getHistory = asyncHandler(async (req, res) => {
  const sessions = await InterviewSession.find({ user: req.user._id }).sort({ createdAt: -1 });
  const reports = await InterviewReport.find({ user: req.user._id }).sort({ createdAt: -1 });

  sendResponse(res, 200, { sessions, reports }, 'Interview history fetched');
});

// @desc    Get a single interview report
// @route   GET /api/interviews/reports/:reportId
// @access  Private
export const getReport = asyncHandler(async (req, res) => {
  const report = await InterviewReport.findOne({ _id: req.params.reportId, user: req.user._id });
  if (!report) throw ApiError.notFound('Interview report not found.');

  sendResponse(res, 200, { report }, 'Report fetched');
});

// @desc    Abandon an in-progress interview session
// @route   POST /api/interviews/:sessionId/abandon
// @access  Private
export const abandonInterview = asyncHandler(async (req, res) => {
  const session = await InterviewSession.findOne({ _id: req.params.sessionId, user: req.user._id });
  if (!session) throw ApiError.notFound('Interview session not found.');

  session.status = 'abandoned';
  await session.save();

  sendResponse(res, 200, null, 'Interview session abandoned');
});
