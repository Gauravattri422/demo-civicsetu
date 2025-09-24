const bcrypt = require('bcryptjs');
const { generateToken } = require('../../middlewares/auth.middleware');
const {
  sendSuccessResponse,
  sendErrorResponse,
  ValidationError,
  AuthenticationError,
  asyncHandler
} = require('../../utils/errorHandler');
const { validateEmail, validatePassword } = require('../../utils/validation');

// Import models
const User = require('../user/user.model');
const { LoginAttempt, AccountLockout } = require('./auth.model');

// Register user
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role = 'citizen' } = req.body;

  // Validation
  if (!name || !email || !password) {
    throw new ValidationError('Name, email, and password are required');
  }

  if (!validateEmail(email)) {
    throw new ValidationError('Please provide a valid email address');
  }

  if (!validatePassword(password)) {
    throw new ValidationError('Password must be at least 6 characters long');
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ValidationError('User with this email already exists');
  }

  // Hash password
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role
  });

  // Generate token
  const token = generateToken(user._id);

  // Remove password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  sendSuccessResponse(res, {
    user: userResponse,
    token
  }, 'User registered successfully', 201);
});

// Register admin (admin-only action)
const registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  // Validation
  if (!name || !email || !password) {
    throw new ValidationError('Name, email, and password are required');
  }

  if (!validateEmail(email)) {
    throw new ValidationError('Please provide a valid email address');
  }

  if (!validatePassword(password)) {
    throw new ValidationError('Password must be at least 6 characters long');
  }

  // Ensure caller is admin (requireAdmin middleware already checked)

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ValidationError('User with this email already exists');
  }

  // Hash password
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create admin user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role: 'admin'
  });

  const userResponse = user.toObject();
  delete userResponse.password;

  sendSuccessResponse(res, { user: userResponse }, 'Admin created successfully', 201);
});

// Login user
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  if (!validateEmail(email)) {
    throw new ValidationError('Please provide a valid email address');
  }

  // Check for account lockout
  const isLocked = await AccountLockout.isAccountLocked(email);
  if (isLocked) {
    throw new AuthenticationError('Account is temporarily locked due to too many failed login attempts');
  }

  // Track login attempt
  const clientIP = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent');

  try {
    // Find user with password
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      // Log failed attempt
      await LoginAttempt.create({
        email,
        ip: clientIP,
        userAgent,
        isSuccessful: false,
        failureReason: 'invalid_email'
      });
      throw new AuthenticationError('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      // Log failed attempt
      await LoginAttempt.create({
        email,
        ip: clientIP,
        userAgent,
        isSuccessful: false,
        failureReason: 'invalid_password'
      });

      // Check if we should lock the account
      const failedAttempts = await LoginAttempt.getFailedAttempts(email);
      if (failedAttempts >= 5) {
        await AccountLockout.lockAccount(user._id, 15 * 60 * 1000); // 15 minutes
      }

      throw new AuthenticationError('Invalid email or password');
    }

    // Log successful attempt
    await LoginAttempt.create({
      email,
      ip: clientIP,
      userAgent,
      isSuccessful: true
    });

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    sendSuccessResponse(res, {
      user: userResponse,
      token
    }, 'Login successful');

  } catch (error) {
    // If it's already an authentication error, just throw it
    if (error instanceof AuthenticationError || error instanceof ValidationError) {
      throw error;
    }

    // Log unexpected error and throw generic auth error
    console.error('Login error:', error);
    throw new AuthenticationError('Login failed');
  }
});

// Get current user profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    throw new AuthenticationError('User not found');
  }

  sendSuccessResponse(res, { user }, 'Profile retrieved successfully');
});

// Change password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new ValidationError('Current password and new password are required');
  }

  if (!validatePassword(newPassword)) {
    throw new ValidationError('New password must be at least 6 characters long');
  }

  // Find user with password
  const user = await User.findById(req.userId).select('+password');
  if (!user) {
    throw new AuthenticationError('User not found');
  }

  // Check current password
  const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
  if (!isCurrentPasswordValid) {
    throw new AuthenticationError('Current password is incorrect');
  }

  // Hash new password
  const salt = await bcrypt.genSalt(12);
  const hashedNewPassword = await bcrypt.hash(newPassword, salt);

  // Update password
  user.password = hashedNewPassword;
  await user.save();

  sendSuccessResponse(res, null, 'Password changed successfully');
});

// Logout (client-side token removal, server-side can implement token blacklisting if needed)
const logout = asyncHandler(async (req, res) => {
  // In a more complex implementation, you might want to blacklist the token
  sendSuccessResponse(res, null, 'Logged out successfully');
});

module.exports = {
  register,
  registerAdmin,
  login,
  getProfile,
  changePassword,
  logout
};