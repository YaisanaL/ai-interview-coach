import mongoose from 'mongoose';

const interviewReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'InterviewSession',
      required: true,
      unique: true,
    },
    jobRole: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
    },
    scores: {
      technical: { type: Number, min: 0, max: 10, default: 0 },
      communication: { type: Number, min: 0, max: 10, default: 0 },
      problemSolving: { type: Number, min: 0, max: 10, default: 0 },
      confidence: { type: Number, min: 0, max: 10, default: 0 },
      overall: { type: Number, min: 0, max: 10, default: 0 },
    },
    strengths: {
      type: [String],
      default: [],
    },
    weaknesses: {
      type: [String],
      default: [],
    },
    improvementSuggestions: {
      type: [String],
      default: [],
    },
    summary: {
      type: String,
      default: '',
    },
    questionCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

interviewReportSchema.index({ user: 1, createdAt: -1 });

const InterviewReport = mongoose.model('InterviewReport', interviewReportSchema);

export default InterviewReport;
