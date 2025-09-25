import { validationResult } from 'express-validator';
import Issue from '../models/Issue.js';
import User from '../models/User.js';
import Admin from '../models/Admin.js';

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private (Users only)
export const createIssue = async (req, res) => {
  try {
    // Check if user is authenticated
    if (req.userType !== 'user') {
      return res.status(403).json({ error: 'Only users can report issues' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const {
      title,
      description,
      category,
      priority = 'Normal',
      address,
      coordinates,
      images = [],
      tags = []
    } = req.body;

    // Create issue
    const issue = await Issue.create({
      title,
      description,
      category,
      priority,
      address,
      location: {
        type: 'Point',
        coordinates: [parseFloat(coordinates[0]), parseFloat(coordinates[1])]
      },
      images,
      tags,
      reportedBy: req.user.id
    });

    // Add issue to user's reported issues
    await User.findByIdAndUpdate(req.user.id, {
      $push: { issuesReported: issue._id }
    });

    const populatedIssue = await Issue.findById(issue._id)
      .populate('reportedBy', 'name username');

    res.status(201).json({
      success: true,
      data: populatedIssue
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get all issues (with filters)
// @route   GET /api/issues
// @access  Public
export const getIssues = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const {
      category,
      status,
      priority,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search,
      lat,
      lng,
      radius = 10 // km
    } = req.query;

    // Build filter
    let filter = { isPublic: true };

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // Text search
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    // Location-based search
    if (lat && lng) {
      filter.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: radius * 1000 // Convert km to meters
        }
      };
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const issues = await Issue.find(filter)
      .populate('reportedBy', 'name username')
      .populate('assignedTo', 'corporationName location')
      .select('-updates') // Exclude updates for list view
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Issue.countDocuments(filter);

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

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Public
export const getIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reportedBy', 'name username profilePicture')
      .populate('assignedTo', 'corporationName location headName')
      .populate('comments.user', 'name username profilePicture')
      .populate('comments.admin', 'corporationName')
      .populate('upvotes.user', 'name username')
      .populate('updates.updatedBy', 'name username corporationName');

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Increment view count
    issue.views += 1;
    await issue.save();

    res.json({
      success: true,
      data: issue
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Upvote/Downvote issue
// @route   PUT /api/issues/:id/upvote
// @access  Private (Users only)
export const toggleUpvote = async (req, res) => {
  try {
    if (req.userType !== 'user') {
      return res.status(403).json({ error: 'Only users can upvote issues' });
    }

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Check if user already upvoted
    const existingUpvote = issue.upvotes.find(
      upvote => upvote.user.toString() === req.user.id
    );

    if (existingUpvote) {
      // Remove upvote
      issue.upvotes = issue.upvotes.filter(
        upvote => upvote.user.toString() !== req.user.id
      );
    } else {
      // Add upvote
      issue.upvotes.push({ user: req.user.id });
    }

    // Recalculate urgency score
    issue.calculateUrgencyScore();
    await issue.save();

    res.json({
      success: true,
      data: {
        upvoted: !existingUpvote,
        upvoteCount: issue.upvotes.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Add comment to issue
// @route   POST /api/issues/:id/comments
// @access  Private
export const addComment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { text } = req.body;
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    const comment = {
      text: text
    };

    if (req.userType === 'user') {
      comment.user = req.user.id;
    } else {
      comment.admin = req.user.id;
    }

    issue.comments.push(comment);
    await issue.save();

    const updatedIssue = await Issue.findById(req.params.id)
      .populate('comments.user', 'name username profilePicture')
      .populate('comments.admin', 'corporationName');

    res.json({
      success: true,
      data: updatedIssue.comments[updatedIssue.comments.length - 1]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get issue statistics
// @route   GET /api/issues/stats/overview
// @access  Public
export const getIssueStats = async (req, res) => {
  try {
    // Status distribution
    const statusStats = await Issue.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Category distribution
    const categoryStats = await Issue.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    // Priority distribution
    const priorityStats = await Issue.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent trends (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const recentTrends = await Issue.aggregate([
      {
        $match: { createdAt: { $gte: thirtyDaysAgo } }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    const totalIssues = await Issue.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalAdmins = await Admin.countDocuments();

    res.json({
      success: true,
      data: {
        totalIssues,
        totalUsers,
        totalAdmins,
        statusDistribution: statusStats,
        categoryDistribution: categoryStats,
        priorityDistribution: priorityStats,
        recentTrends
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get trending/popular issues
// @route   GET /api/issues/trending
// @access  Public
export const getTrendingIssues = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const trendingIssues = await Issue.find({ isPublic: true })
      .populate('reportedBy', 'name username')
      .populate('assignedTo', 'corporationName')
      .sort({ urgencyScore: -1, upvoteCount: -1, views: -1 })
      .limit(limit)
      .select('-updates -comments');

    res.json({
      success: true,
      data: trendingIssues
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};