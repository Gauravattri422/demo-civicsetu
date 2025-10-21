import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Admin from '../models/Admin.js';

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, username, email, password, phone, age, gender, address } = req.body;

    // Check if user exists
    let user = await User.findOne({
      $or: [{ email }, { username }, { phone }]
    });

    if (user) {
      let field = 'User';
      if (user.email === email) field = 'Email';
      else if (user.username === username) field = 'Username';
      else if (user.phone === phone) field = 'Phone';

      return res.status(400).json({ error: `${field} already exists` });
    }

    // Create user
    user = await User.create({
      name,
      username,
      email,
      password,
      phone,
      age,
      gender,
      address
    });

    // Create token
    const token = user.getSignedJwtToken();

    const userData = {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role
    };

    // Set cookie
    res.cookie('token', token, {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });

    res.status(201).json({
      success: true,
      token,
      user: userData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Register admin
// @route   POST /api/auth/register-admin
// @access  Public
export const registerAdmin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const {
      corporationName,
      location,
      headName,
      headAadhar,
      workersSanitation,
      workersWater,
      workersRoads,
      email,
      password,
      phone
    } = req.body;

    // Check if admin exists
    let admin = await Admin.findOne({
      $or: [{ email }, { headAadhar }, { phone }]
    });

    if (admin) {
      let field = 'Admin';
      if (admin.email === email) field = 'Email';
      else if (admin.headAadhar === headAadhar) field = 'Aadhar number';
      else if (admin.phone === phone) field = 'Phone';

      return res.status(400).json({ error: `${field} already exists` });
    }

    // Default coverage area (can be updated later)
    const defaultCoverageArea = {
      type: 'Polygon',
      coordinates: [[[77.0, 28.0], [77.5, 28.0], [77.5, 28.5], [77.0, 28.5], [77.0, 28.0]]]
    };

    // Create admin
    admin = await Admin.create({
      corporationName,
      location,
      headName,
      headAadhar,
      workers: {
        sanitation: parseInt(workersSanitation) || 0,
        water: parseInt(workersWater) || 0,
        roads: parseInt(workersRoads) || 0
      },
      email,
      password,
      phone,
      coverageArea: defaultCoverageArea
    });

    // Create token
    const token = admin.getSignedJwtToken();

    const adminData = {
      id: admin._id,
      corporationName: admin.corporationName,
      location: admin.location,
      email: admin.email,
      phone: admin.phone,
      role: admin.role
    };

    // Set cookie
    res.cookie('token', token, {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });

    res.status(201).json({
      success: true,
      token,
      user: adminData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Login user/admin
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { email, phone, username, password } = req.body;

    // Check for user first - support email, phone, or username login
    let user = null;
    let isAdmin = false;

    // Try to find user by email, phone, or username
    if (email) {
      user = await User.findOne({ email }).select('+password');
    } else if (phone) {
      user = await User.findOne({ phone }).select('+password');
    } else if (username) {
      user = await User.findOne({ username }).select('+password');
    }

    // If not found in users, check admins (admins use email)
    if (!user && email) {
      user = await Admin.findOne({ email }).select('+password');
      isAdmin = true;
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Create token
    const token = user.getSignedJwtToken();

    const userData = isAdmin ? {
      id: user._id,
      corporationName: user.corporationName,
      location: user.location,
      email: user.email,
      phone: user.phone,
      role: user.role
    } : {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role
    };

    // Set cookie
    res.cookie('token', token, {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });

    res.json({
      success: true,
      token,
      user: userData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = (req, res) => {
  res.cookie('token', '', {
    expires: new Date(0),
    httpOnly: true
  });

  res.json({
    success: true,
    message: 'Logged out successfully'
  });
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = req.user;
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Send OTP for phone verification
// @route   POST /api/auth/send-otp
// @access  Public
export const sendOTP = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { phone } = req.body;

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // In a real application, you would send this OTP via SMS
    // For now, we'll just return success (in development, you can log the OTP)
    console.log(`OTP for ${phone}: ${otp}`);

    // Store OTP in memory/database for verification (implement as needed)
    // For demo purposes, we'll just return success

    res.json({
      success: true,
      message: 'OTP sent successfully',
      // In development, you might want to return the OTP
      ...(process.env.NODE_ENV === 'development' && { otp })
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOTP = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { phone, otp } = req.body;

    // In a real application, you would verify the OTP against stored value
    // For demo purposes, we'll accept any 6-digit OTP
    if (otp.length === 6) {
      res.json({
        success: true,
        message: 'Phone verified successfully'
      });
    } else {
      res.status(400).json({ error: 'Invalid OTP' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};