const User = require('./user.model');
const {
  sendSuccessResponse,
  sendErrorResponse,
  ValidationError,
  NotFoundError,
  AuthorizationError,
  asyncHandler
} = require('../../utils/errorHandler');
const { validateEmail, validatePhoneNumber } = require('../../utils/validation');

// Get user profile
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  sendSuccessResponse(res, { user }, 'User profile retrieved successfully');
});

// Update user profile
const updateUserProfile = asyncHandler(async (req, res) => {
  const { name, phone, address, preferences } = req.body;

  const user = await User.findById(req.userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Validate phone if provided
  if (phone && !validatePhoneNumber(phone)) {
    throw new ValidationError('Please provide a valid phone number');
  }

  // Update fields
  if (name) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (address) user.address = { ...user.address, ...address };
  if (preferences) user.preferences = { ...user.preferences, ...preferences };

  await user.save();

  sendSuccessResponse(res, { user }, 'Profile updated successfully');
});

// Get all users (admin only)
const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by role
  if (req.query.role) {
    query.role = req.query.role;
  }

  // Filter by active status
  if (req.query.isActive !== undefined) {
    query.isActive = req.query.isActive === 'true';
  }

  // Search by name or email
  if (req.query.search) {
    query.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  const users = await User.find(query)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(query);

  sendSuccessResponse(res, {
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  }, 'Users retrieved successfully');
});

// Get user by ID (admin only)
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  sendSuccessResponse(res, { user }, 'User retrieved successfully');
});

// Update user status (admin only)
const updateUserStatus = asyncHandler(async (req, res) => {
  const { isActive, role } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Prevent admin from deactivating themselves
  if (req.userId === user._id.toString() && isActive === false) {
    throw new ValidationError('You cannot deactivate your own account');
  }

  // Prevent changing role of another admin unless super admin
  if (user.role === 'admin' && req.userId !== user._id.toString()) {
    throw new AuthorizationError('Cannot modify another admin user');
  }

  if (isActive !== undefined) user.isActive = isActive;
  if (role && ['citizen', 'admin', 'moderator'].includes(role)) {
    user.role = role;
  }

  await user.save();

  sendSuccessResponse(res, { user }, 'User status updated successfully');
});

// Delete user (admin only)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Prevent admin from deleting themselves
  if (req.userId === user._id.toString()) {
    throw new ValidationError('You cannot delete your own account');
  }

  // Prevent deleting another admin unless super admin
  if (user.role === 'admin') {
    throw new AuthorizationError('Cannot delete admin user');
  }

  await User.findByIdAndDelete(req.params.id);

  sendSuccessResponse(res, null, 'User deleted successfully');
});

// Get user statistics
const getUserStats = asyncHandler(async (req, res) => {
  const stats = await User.getUserStats();

  sendSuccessResponse(res, { stats }, 'User statistics retrieved successfully');
});

// Upload profile picture
const uploadProfilePicture = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ValidationError('Please upload an image file');
  }

  const user = await User.findById(req.userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Update profile picture path
  user.profilePicture = `/uploads/${req.file.filename}`;
  await user.save();

  sendSuccessResponse(res, {
    profilePicture: user.profilePicture
  }, 'Profile picture uploaded successfully');
});

module.exports = {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getUserStats,
  uploadProfilePicture
};