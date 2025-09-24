const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin } = require('../../middlewares/auth.middleware');
const { authLimiter } = require('../../middlewares/rateLimiter.middleware');
const { validateRegistration, validateLogin } = require('../../middlewares/validation.middleware');
const {
  register,
  registerAdmin,
  login,
  getProfile,
  changePassword,
  logout
} = require('./auth.controller');

// Apply rate limiting to all auth routes
router.use(authLimiter);

// Public routes
router.post('/register', validateRegistration, register); // Citizen/self-signup
router.post('/login', validateLogin, login);

// Protected routes
router.use(authenticateToken); // Apply authentication middleware to all routes below

// Only admins can create other admins
router.post('/register-admin', requireAdmin, validateRegistration, registerAdmin);

router.get('/profile', getProfile);
router.put('/change-password', changePassword);
router.post('/logout', logout);

module.exports = router;