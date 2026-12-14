import User from '../models/User.js';
import Resume from '../models/Resume.js';
import InterviewSession from '../models/InterviewSession.js';
import InterviewReport from '../models/InterviewReport.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

// @desc    Update current user's profile
// @route   PATCH /api/users/me
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const { name, targetRole, experienceLevel } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) throw ApiError.notFound('User not found.');

  if (name !== undefined) user.name = name;
  if (targetRole !== undefined) user.targetRole = targetRole;
  if (experienceLevel !== undefined) user.experienceLevel = experienceLevel;

  await user.save();

  sendResponse(res, 200, { user: user.toSafeObject() }, 'Profile updated successfully');
});

// @desc    Change current user's password
// @route   PATCH /api/users/me/password
// @access  Private
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');
  const isMatch = await user.comparePassword(currentPassword);

  if (!isMatch) {
    throw ApiError.badRequest('Current password is incorrect.');
  }

  user.password = newPassword;
  await user.save();

  sendResponse(res, 200, null, 'Password changed successfully');
});

// @desc    Delete current user's account and all associated data
// @route   DELETE /api/users/me
// @access  Private
export const deleteAccount = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  await Promise.all([
    Resume.deleteMany({ user: userId }),
    InterviewSession.deleteMany({ user: userId }),
    InterviewReport.deleteMany({ user: userId }),
    User.findByIdAndDelete(userId),
  ]);

  res.clearCookie('token');
  sendResponse(res, 200, null, 'Account and all associated data deleted successfully');
});

// @desc    Get dashboard overview (stats, recent interviews)
// @route   GET /api/users/me/dashboard
// @access  Private
export const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [recentReports, activeResume, totalSessions] = await Promise.all([
    InterviewReport.find({ user: userId }).sort({ createdAt: -1 }).limit(5),
    Resume.findOne({ user: userId, isActive: true }).sort({ createdAt: -1 }),
    InterviewSession.countDocuments({ user: userId }),
  ]);

  sendResponse(
    res,
    200,
    {
      user: req.user.toSafeObject(),
      stats: req.user.stats,
      recentReports,
      hasResume: Boolean(activeResume),
      totalSessions,
    },
    'Dashboard data fetched'
  );
});
