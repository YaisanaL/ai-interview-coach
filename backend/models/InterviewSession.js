import mongoose from 'mongoose';

const qaSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    question: { type: String, required: true },
    questionType: {
      type: String,
      enum: ['technical', 'behavioral', 'situational', 'followup'],
      default: 'technical',
    },
    answer: { type: String, default: '' },
    evaluation: {
      technicalScore: { type: Number, min: 0, max: 10, default: null },
      communicationScore: { type: Number, min: 0, max: 10, default: null },
      problemSolvingScore: { type: Number, min: 0, max: 10, default: null },
      confidenceScore: { type: Number, min: 0, max: 10, default: null },
      feedback: { type: String, default: '' },
      strengths: { type: [String], default: [] },
      weaknesses: { type: [String], default: [] },
    },
    answeredAt: { type: Date, default: null },
  },
  { _id: false }
);

const interviewSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
    },
    jobRole: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed', 'abandoned'],
      default: 'in_progress',
      index: true,
    },
    questions: {
      type: [qaSchema],
      default: [],
    },
    currentQuestionIndex: {
      type: Number,
      default: 0,
    },
    maxQuestions: {
      type: Number,
      default: 8,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

interviewSessionSchema.index({ user: 1, status: 1, createdAt: -1 });

const InterviewSession = mongoose.model('InterviewSession', interviewSessionSchema);

export default InterviewSession;
