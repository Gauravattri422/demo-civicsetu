import { validationResult } from 'express-validator';
import Admin from '../models/Admin.js';
import Issue from '../models/Issue.js';
import User from '../models/User.js';

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
export const getAdminStats = async (req, res) => {
  try {
    const adminId = req.user.id;

    // Get issues assigned to this admin
    const issueStats = await Issue.aggregate([
      { $match: { assignedTo: adminId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get category-wise breakdown
    const categoryStats = await Issue.aggregate([
      { $match: { assignedTo: adminId } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get priority breakdown
    const priorityStats = await Issue.aggregate([
      { $match: { assignedTo: adminId } },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get recent issues
    const recentIssues = await Issue.find({ assignedTo: adminId })
      .populate('reportedBy', 'name username')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('title category status priority createdAt urgencyScore');

    // Format stats
    const stats = {
      totalIssues: 0,
      pending: 0,
      inProgress: 0,
      resolved: 0,
      underReview: 0,
      rejected: 0
    };

    issueStats.forEach(stat => {
      stats.totalIssues += stat.count;
      const key = stat._id.toLowerCase().replace(/\s+/g, '');
      if (stats.hasOwnProperty(key)) {
        stats[key] = stat.count;
      }
    });

    res.json({
      success: true,
      data: {
        issueStats: stats,
        categoryBreakdown: categoryStats,
        priorityBreakdown: priorityStats,
        recentIssues
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get all issues assigned to admin
// @route   GET /api/admin/issues
// @access  Private (Admin)
export const getAdminIssues = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const { status, category, priority, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Build filter
    const filter = { assignedTo: req.user.id };
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const issues = await Issue.find(filter)
      .populate('reportedBy', 'name username phone')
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

// @desc    Update issue status
// @route   PUT /api/admin/issues/:id/status
// @access  Private (Admin)
export const updateIssueStatus = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { status, comment, estimatedResolutionDate } = req.body;
    const issueId = req.params.id;

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    if (issue.assignedTo && issue.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this issue' });
    }

    // Update issue
    issue.status = status;
    if (estimatedResolutionDate) {
      issue.estimatedResolutionDate = new Date(estimatedResolutionDate);
    }

    if (status === 'Resolved') {
      issue.actualResolutionDate = new Date();
    }

    // Add update to history
    const update = {
      text: comment || `Status changed to ${status}`,
      updatedBy: req.user.id,
      updatedByModel: 'Admin',
      status: status
    };
    issue.updates.push(update);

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

// @desc    Assign issue to admin
// @route   PUT /api/admin/issues/:id/assign
// @access  Private (Admin)
export const assignIssue = async (req, res) => {
  try {
    const issueId = req.params.id;
    const adminId = req.user.id;

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    if (issue.assignedTo) {
      return res.status(400).json({ error: 'Issue is already assigned' });
    }

    issue.assignedTo = adminId;
    issue.status = 'In Progress';

    // Add update to history
    const update = {
      text: 'Issue assigned and moved to In Progress',
      updatedBy: adminId,
      updatedByModel: 'Admin',
      status: 'In Progress'
    };
    issue.updates.push(update);

    await issue.save();

    // Add issue to admin's managed issues
    await Admin.findByIdAndUpdate(adminId, {
      $addToSet: { issuesManaged: issueId }
    });

    res.json({
      success: true,
      data: issue
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Add comment to issue
// @route   POST /api/admin/issues/:id/comments
// @access  Private (Admin)
export const addIssueComment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { text } = req.body;
    const issueId = req.params.id;

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    const comment = {
      admin: req.user.id,
      text: text
    };

    issue.comments.push(comment);
    await issue.save();

    const updatedIssue = await Issue.findById(issueId)
      .populate('comments.admin', 'corporationName')
      .populate('comments.user', 'name username');

    res.json({
      success: true,
      data: updatedIssue.comments[updatedIssue.comments.length - 1]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get all corporations/admins
// @route   GET /api/admin/corporations
// @access  Private (Admin)
export const getCorporations = async (req, res) => {
  try {
    const corporations = await Admin.find({})
      .select('-password')
      .populate('issuesManaged', 'title status priority');

    res.json({
      success: true,
      data: corporations
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Update admin profile
// @route   PUT /api/admin/profile
// @access  Private (Admin)
export const updateAdminProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const fieldsToUpdate = {};
    const allowedFields = ['corporationName', 'location', 'headName', 'workers', 'phone'];

    Object.keys(req.body).forEach(key => {
      if (allowedFields.includes(key)) {
        fieldsToUpdate[key] = req.body[key];
      }
    });

    const admin = await Admin.findByIdAndUpdate(
      req.user.id,
      fieldsToUpdate,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      data: admin
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};