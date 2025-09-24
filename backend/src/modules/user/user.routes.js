const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin } = require('../../middlewares/auth.middleware');
const { uploadProfilePic } = require('../../middlewares/upload.middleware');
const {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getUserStats,
  uploadProfilePicture
} = require('./user.controller');

// Protected routes (authenticated users)
router.use(authenticateToken);

// User profile routes
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.post('/profile/picture', uploadProfilePic, uploadProfilePicture);

// Admin-only routes
router.get('/stats', requireAdmin, getUserStats);
router.get('/', requireAdmin, getAllUsers);
router.get('/:id', requireAdmin, getUserById);
router.put('/:id/status', requireAdmin, updateUserStatus);
router.delete('/:id', requireAdmin, deleteUser);

module.exports = router;