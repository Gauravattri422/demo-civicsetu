const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin, optionalAuth } = require('../../middlewares/auth.middleware');
const { uploadMultiple } = require('../../middlewares/upload.middleware');
const { issueLimiter } = require('../../middlewares/rateLimiter.middleware');
const { validateIssueCreation, validateIssueUpdate, validateComment, validateVote } = require('../../middlewares/validation.middleware');
const {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
  voteOnIssue,
  addComment,
  getUserIssues,
  getIssueStats,
  assignIssue
} = require('./issue.controller');

// Public routes (no authentication required)
router.get('/', optionalAuth, getIssues);
router.get('/stats', getIssueStats);
router.get('/:id', optionalAuth, getIssueById);

// Protected routes (authentication required)
router.use(authenticateToken);

// Issue management routes
router.post('/', issueLimiter, uploadMultiple('images', 5), validateIssueCreation, createIssue);
router.put('/:id', validateIssueUpdate, updateIssue);
router.delete('/:id', deleteIssue);

// User's issues
router.get('/user/my-issues', getUserIssues);

// Voting routes
router.post('/:id/vote', validateVote, voteOnIssue);

// Comment routes
router.post('/:id/comments', validateComment, addComment);

// Admin-only routes
router.put('/:id/assign', requireAdmin, assignIssue);
// (Removed duplicated routes)

module.exports = router;