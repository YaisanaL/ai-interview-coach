import fs from 'fs';
import Resume from '../models/Resume.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';
import { extractTextFromPdf, parseResumeWithAI } from '../services/resumeParserService.js';

// @desc    Upload and parse a resume PDF
// @route   POST /api/resumes/upload
// @access  Private
export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw ApiError.badRequest('No resume file was uploaded. Please attach a PDF.');
  }

  const rawText = await extractTextFromPdf(req.file.path);

  // Deactivate previous resumes so only the latest is "active"
  await Resume.updateMany({ user: req.user._id }, { isActive: false });

  const resume = await Resume.create({
    user: req.user._id,
    fileName: req.file.originalname,
    filePath: req.file.path,
    fileSize: req.file.size,
    rawText,
    parseStatus: 'pending',
    isActive: true,
  });

  try {
    const parsed = await parseResumeWithAI(rawText);
    resume.parsed = parsed;
    resume.parseStatus = 'completed';
    await resume.save();
  } catch (error) {
    resume.parseStatus = 'failed';
    await resume.save();
  }

  sendResponse(res, 201, { resume }, 'Resume uploaded and processed successfully');
});

// @desc    Get the current user's active resume
// @route   GET /api/resumes/active
// @access  Private
export const getActiveResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ user: req.user._id, isActive: true }).sort({ createdAt: -1 });

  sendResponse(res, 200, { resume: resume || null }, 'Active resume fetched');
});

// @desc    Get all resumes uploaded by the current user
// @route   GET /api/resumes
// @access  Private
export const getAllResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
  sendResponse(res, 200, { resumes }, 'Resumes fetched');
});

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });

  if (!resume) {
    throw ApiError.notFound('Resume not found.');
  }

  if (fs.existsSync(resume.filePath)) {
    fs.unlinkSync(resume.filePath);
  }

  await resume.deleteOne();

  sendResponse(res, 200, null, 'Resume deleted successfully');
});
