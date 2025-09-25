import express from 'express';
import { body } from 'express-validator';
import { protect, userOnly } from '../middleware/auth.js';
import {
  getUserProfile,
  updateUserProfile,
  getUserIssues,
  getUserStats
} from '../controllers/userController.js';

const router = express.Router();

// All routes are protected and user-only
router.use(protect);
router.use(userOnly);

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private (User)
router.get('/profile', getUserProfile);

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private (User)
router.put('/profile', [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('phone').optional().matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number')
], updateUserProfile);

// @desc    Get user's reported issues
// @route   GET /api/users/issues
// @access  Private (User)
router.get('/issues', getUserIssues);

// @desc    Get user dashboard stats
// @route   GET /api/users/stats
// @access  Private (User)
router.get('/stats', getUserStats);

export default router;