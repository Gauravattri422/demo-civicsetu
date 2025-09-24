const express = require('express');
const router = express.Router();
const { authenticateToken, requireModerator, requireAdmin } = require('../../middlewares/auth.middleware');
const {
  getAdminStats,
  getIssueAnalytics,
  getSystemMetrics,
  getExportData,
  sendSystemAlert
} = require('./admin.controller');

// Apply authentication and admin middleware to all routes
router.use(authenticateToken);
router.use(requireAdmin);

// Dashboard and statistics routes
router.get('/stats', getAdminStats);
router.get('/analytics', getIssueAnalytics);
router.get('/metrics', getSystemMetrics);

// Data export routes
router.get('/export', getExportData);

// System management routes
router.post('/alerts', sendSystemAlert);

module.exports = router;