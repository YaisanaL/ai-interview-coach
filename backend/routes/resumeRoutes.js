import express from 'express';
import {
  uploadResume,
  getActiveResume,
  getAllResumes,
  deleteResume,
} from '../controllers/resumeController.js';
import { protect } from '../middleware/auth.js';
import { uploadResume as uploadMiddleware } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);

router.post('/upload', uploadMiddleware.single('resume'), uploadResume);
router.get('/active', getActiveResume);
router.get('/', getAllResumes);
router.delete('/:id', deleteResume);

export default router;
