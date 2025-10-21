import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import {
  registerUser,
  registerAdmin,
  login,
  logout,
  getMe,
  sendOTP,
  verifyOTP
} from '../controllers/authController.js';

const router = express.Router();

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('username').notEmpty().withMessage('Username is required'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number')
], registerUser);

// @desc    Register admin
// @route   POST /api/auth/register-admin
// @access  Public
router.post('/register-admin', [
  body('corporationName').notEmpty().withMessage('Corporation name is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('headName').notEmpty().withMessage('Head name is required'),
  body('headAadhar').matches(/^[0-9]{12}$/).withMessage('Please add a valid 12-digit Aadhar number'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number')
], registerAdmin);

// @desc    Login user/admin
// @route   POST /api/auth/login
// @access  Public
router.post('/login', [
  body('password').exists().withMessage('Password is required'),
  // Allow login with email, phone, or username (at least one required)
  body().custom((value, { req }) => {
    const { email, phone, username } = req.body;
    if (!email && !phone && !username) {
      throw new Error('Please provide email, phone, or username');
    }
    // If email is provided, validate it
    if (email && !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
      throw new Error('Please include a valid email');
    }
    // If phone is provided, validate it
    if (phone && !/^\+91[0-9]{10}$/.test(phone)) {
      throw new Error('Please add a valid Indian phone number');
    }
    return true;
  })
], login);

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Public
router.post('/logout', logout);

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
router.get('/me', protect, getMe);

// @desc    Send OTP for phone verification
// @route   POST /api/auth/send-otp
// @access  Public
router.post('/send-otp', [
  body('phone').matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number')
], sendOTP);

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
router.post('/verify-otp', [
  body('phone').matches(/^\+91[0-9]{10}$/).withMessage('Please add a valid Indian phone number'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
], verifyOTP);

export default router;