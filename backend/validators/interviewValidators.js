import { body, param } from 'express-validator';

export const startInterviewValidator = [
  body('jobRole').trim().notEmpty().withMessage('Job role is required').isLength({ max: 100 }),
  body('difficulty')
    .optional()
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Difficulty must be beginner, intermediate, or advanced'),
  body('resumeId').optional().isMongoId().withMessage('Invalid resume ID'),
];

export const submitAnswerValidator = [
  param('sessionId').isMongoId().withMessage('Invalid session ID'),
  body('questionId').notEmpty().withMessage('Question ID is required'),
  body('answer').trim().notEmpty().withMessage('Answer cannot be empty').isLength({ max: 5000 }),
];

export const sessionIdValidator = [param('sessionId').isMongoId().withMessage('Invalid session ID')];
