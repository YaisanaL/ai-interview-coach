import express from 'express';
import {
  startInterview,
  answerQuestion,
  finishInterview,
  getSession,
  getHistory,
  getReport,
  abandonInterview,
} from '../controllers/interviewController.js';
import {
  startInterviewValidator,
  submitAnswerValidator,
  sessionIdValidator,
} from '../validators/interviewValidators.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/start', startInterviewValidator, validate, startInterview);
router.get('/', getHistory);
router.get('/reports/:reportId', getReport);
router.get('/:sessionId', sessionIdValidator, validate, getSession);
router.post('/:sessionId/answer', submitAnswerValidator, validate, answerQuestion);
router.post('/:sessionId/complete', sessionIdValidator, validate, finishInterview);
router.post('/:sessionId/abandon', sessionIdValidator, validate, abandonInterview);

export default router;
