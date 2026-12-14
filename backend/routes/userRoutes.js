import express from 'express';
import {
  updateProfile,
  changePassword,
  deleteAccount,
  getDashboard,
} from '../controllers/userController.js';
import { updateProfileValidator, changePasswordValidator } from '../validators/authValidators.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/me/dashboard', getDashboard);
router.patch('/me', updateProfileValidator, validate, updateProfile);
router.patch('/me/password', changePasswordValidator, validate, changePassword);
router.delete('/me', deleteAccount);

export default router;
