import express from 'express';
import { body } from 'express-validator';
import { protect, adminOnly } from '../middleware/auth.js';
import {
  getAdminStats,
  getAdminIssues,
  updateIssueStatus,
  assignIssue,
  addIssueComment,
  getCorporations,
  updateAdminProfile
} from '../controllers/adminController.js';

const router = express.Router();

// All routes are protected and admin-only
router.use(protect);
router.use(adminOnly);

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
router.get('/stats', getAdminStats);

// @desc    Get all issues assigned to admin
// @route   GET /api/admin/issues
// @access  Private (Admin)
router.get('/issues', getAdminIssues);

// @desc    Update issue status
// @route   PUT /api/admin/issues/:id/status
// @access  Private (Admin)
router.put('/issues/:id/status', [
  body('status').isIn(['Pending', 'In Progress', 'Under Review', 'Resolved', 'Rejected', 'Closed'])
    .withMessage('Invalid status'),
  body('comment').optional().isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters')
], updateIssueStatus);

// @desc    Assign issue to admin
// @route   PUT /api/admin/issues/:id/assign
// @access  Private (Admin)
router.put('/issues/:id/assign', assignIssue);

// @desc    Add comment to issue
// @route   POST /api/admin/issues/:id/comments
// @access  Private (Admin)
router.post('/issues/:id/comments', [
  body('text').notEmpty().withMessage('Comment text is required')
    .isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters')
], addIssueComment);

// @desc    Get all corporations/admins
// @route   GET /api/admin/corporations
// @access  Private (Admin)
router.get('/corporations', getCorporations);

// @desc    Update admin profile
// @route   PUT /api/admin/profile
// @access  Private (Admin)
router.put('/profile', [
  body('corporationName').optional().notEmpty().withMessage('Corporation name cannot be empty'),
  body('phone').optional().matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number')
], updateAdminProfile);

export default router;