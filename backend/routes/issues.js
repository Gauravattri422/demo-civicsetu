import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import {
  createIssue,
  getIssues,
  getIssue,
  toggleUpvote,
  addComment,
  getIssueStats,
  getTrendingIssues
} from '../controllers/issueController.js';

const router = express.Router();

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private (Users only)
router.post('/', [
  protect,
  body('title').notEmpty().withMessage('Title is required')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('description').notEmpty().withMessage('Description is required')
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  body('category').isIn([
    'Infrastructure', 'Repairs', 'Cleaning', 'Water Supply', 'Electricity',
    'Roads', 'Sanitation', 'Public Transport', 'Parks & Recreation', 'Other'
  ]).withMessage('Invalid category'),
  body('address').notEmpty().withMessage('Address is required'),
  body('coordinates').isArray().withMessage('Coordinates must be an array')
    .custom(coords => coords.length === 2).withMessage('Coordinates must have exactly 2 elements')
], createIssue);

// @desc    Get all issues (with filters)
// @route   GET /api/issues
// @access  Public
router.get('/', getIssues);

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Public
router.get('/:id', getIssue);

// @desc    Upvote/Downvote issue
// @route   PUT /api/issues/:id/upvote
// @access  Private (Users only)
router.put('/:id/upvote', protect, toggleUpvote);

// @desc    Add comment to issue
// @route   POST /api/issues/:id/comments
// @access  Private
router.post('/:id/comments', [
  protect,
  body('text').notEmpty().withMessage('Comment text is required')
    .isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters')
], addComment);

// @desc    Get issue statistics
// @route   GET /api/issues/stats/overview
// @access  Public
router.get('/stats/overview', getIssueStats);

// @desc    Get trending/popular issues
// @route   GET /api/issues/trending
// @access  Public
router.get('/trending', getTrendingIssues);

export default router;