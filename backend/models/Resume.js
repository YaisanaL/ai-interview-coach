import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
    },
    rawText: {
      type: String,
      default: '',
    },
    parsed: {
      skills: { type: [String], default: [] },
      projects: [
        {
          title: String,
          description: String,
          technologies: [String],
        },
      ],
      education: [
        {
          institution: String,
          degree: String,
          field: String,
          year: String,
        },
      ],
      experience: [
        {
          company: String,
          role: String,
          duration: String,
          description: String,
        },
      ],
      summary: { type: String, default: '' },
    },
    parseStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

resumeSchema.index({ user: 1, isActive: 1 });

const Resume = mongoose.model('Resume', resumeSchema);

export default Resume;
