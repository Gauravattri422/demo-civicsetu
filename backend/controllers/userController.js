import { validationResult } from 'express-validator';
import User from '../models/User.js';
import Issue from '../models/Issue.js';

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private (User)
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('issuesReported');
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private (User)
export const updateUserProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const fieldsToUpdate = {};
    const { name, age, gender, address, profilePicture } = req.body;

    if (name) fieldsToUpdate.name = name;
    if (age) fieldsToUpdate.age = age;
    if (gender) fieldsToUpdate.gender = gender;
    if (address) fieldsToUpdate.address = address;
    if (profilePicture) fieldsToUpdate.profilePicture = profilePicture;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      fieldsToUpdate,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get user's reported issues
// @route   GET /api/users/issues
// @access  Private (User)
export const getUserIssues = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const issues = await Issue.find({ reportedBy: req.user.id })
      .populate('assignedTo', 'corporationName location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Issue.countDocuments({ reportedBy: req.user.id });

    res.json({
      success: true,
      data: issues,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalIssues: total,
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get user dashboard stats
// @route   GET /api/users/stats
// @access  Private (User)
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get issue statistics
    const issueStats = await Issue.aggregate([
      { $match: { reportedBy: userId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get total upvotes received on user's issues
    const upvotesReceived = await Issue.aggregate([
      { $match: { reportedBy: userId } },
      {
        $group: {
          _id: null,
          totalUpvotes: { $sum: { $size: '$upvotes' } }
        }
      }
    ]);

    // Get recent activity (last 5 issues)
    const recentIssues = await Issue.find({ reportedBy: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title status createdAt category');

    // Format stats
    const stats = {
      totalIssues: 0,
      pending: 0,
      inProgress: 0,
      resolved: 0,
      rejected: 0
    };

    issueStats.forEach(stat => {
      stats.totalIssues += stat.count;
      stats[stat._id.toLowerCase().replace(' ', '')] = stat.count;
    });

    res.json({
      success: true,
      data: {
        issueStats: stats,
        totalUpvotes: upvotesReceived[0]?.totalUpvotes || 0,
        reputation: req.user.reputation || 0,
        recentActivity: recentIssues
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};