const Issue = require('./issue.model');
const User = require('../user/user.model');
const {
  sendSuccessResponse,
  sendErrorResponse,
  ValidationError,
  NotFoundError,
  AuthorizationError,
  asyncHandler
} = require('../../utils/errorHandler');
const {
  validateCoordinates,
  validateIssueCategory,
  validateIssuePriority,
  validateIssueStatus,
  sanitizeInput
} = require('../../utils/validation');

// Create new issue
const createIssue = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    priority,
    location,
    address
  } = req.body;

  // Validation
  if (!title || !description || !category) {
    throw new ValidationError('Title, description, and category are required');
  }

  if (!validateIssueCategory(category)) {
    throw new ValidationError('Invalid category provided');
  }

  if (priority && !validateIssuePriority(priority)) {
    throw new ValidationError('Invalid priority level');
  }

  if (!location || !location.coordinates || location.coordinates.length !== 2) {
    throw new ValidationError('Valid location coordinates are required');
  }

  const [lng, lat] = location.coordinates;
  if (!validateCoordinates(lat, lng)) {
    throw new ValidationError('Invalid coordinates provided');
  }

  // Handle uploaded images
  const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

  // Create issue
  const issue = await Issue.create({
    title: sanitizeInput(title),
    description: sanitizeInput(description),
    category,
    priority: priority || 'Normal',
    location: {
      type: 'Point',
      coordinates: [lng, lat]
    },
    address,
    images,
    reportedBy: req.userId
  });

  // Update user's issue count
  await User.findByIdAndUpdate(req.userId, {
    $inc: { 'stats.issuesReported': 1 }
  });

  // Populate reporter info
  await issue.populate('reportedBy', 'name email');

  sendSuccessResponse(res, { issue }, 'Issue created successfully', 201);
});

// Get all issues with filtering and pagination
const getIssues = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Build query
  const query = { isPublic: true };

  // Filter by status
  if (req.query.status) {
    query.status = req.query.status;
  }

  // Filter by category
  if (req.query.category) {
    query.category = req.query.category;
  }

  // Filter by priority
  if (req.query.priority) {
    query.priority = req.query.priority;
  }

  // Search by title or description
  if (req.query.search) {
    query.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  // Filter by location (nearby issues)
  if (req.query.lat && req.query.lng) {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    const radius = parseInt(req.query.radius) || 5000; // 5km default

    if (validateCoordinates(lat, lng)) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radius
        }
      };
    }
  }

  // Sort options
  let sortOption = { createdAt: -1 }; // Default: newest first
  if (req.query.sort) {
    switch (req.query.sort) {
      case 'priority':
        sortOption = { urgencyScore: -1, createdAt: -1 };
        break;
      case 'votes':
        sortOption = { netVotes: -1, createdAt: -1 };
        break;
      case 'oldest':
        sortOption = { createdAt: 1 };
        break;
      case 'nearest':
        // For nearest, we already use $near in query
        break;
    }
  }

  const issues = await Issue.find(query)
    .populate('reportedBy', 'name')
    .populate('assignedTo', 'name')
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

  const total = await Issue.countDocuments(query);

  sendSuccessResponse(res, {
    issues,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  }, 'Issues retrieved successfully');
});

// Get single issue by ID
const getIssueById = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id)
    .populate('reportedBy', 'name email profilePicture')
    .populate('assignedTo', 'name email')
    .populate('comments.user', 'name profilePicture');

  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  sendSuccessResponse(res, { issue }, 'Issue retrieved successfully');
});

// Update issue (only by reporter or admin)
const updateIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  const user = await User.findById(req.userId);

  // Check authorization
  if (issue.reportedBy.toString() !== req.userId && !user.canModerate()) {
    throw new AuthorizationError('You can only update your own issues');
  }

  const { title, description, category, priority, status, address } = req.body;

  // Validate inputs
  if (category && !validateIssueCategory(category)) {
    throw new ValidationError('Invalid category provided');
  }

  if (priority && !validateIssuePriority(priority)) {
    throw new ValidationError('Invalid priority level');
  }

  if (status && !validateIssueStatus(status)) {
    throw new ValidationError('Invalid status provided');
  }

  // Update fields
  if (title) issue.title = sanitizeInput(title);
  if (description) issue.description = sanitizeInput(description);
  if (category) issue.category = category;
  if (priority) issue.priority = priority;
  if (address) issue.address = { ...issue.address, ...address };

  // Only moderators/admins can update status
  if (status && user.canModerate()) {
    issue.status = status;

    // Set resolution time if status is resolved
    if (status === 'Resolved' && !issue.actualResolutionTime) {
      issue.actualResolutionTime = new Date();

      // Update user's resolved issues count if reporter
      if (issue.reportedBy.toString() === req.userId) {
        await User.findByIdAndUpdate(req.userId, {
          $inc: { 'stats.issuesResolved': 1 }
        });
      }
    }
  }

  await issue.save();

  sendSuccessResponse(res, { issue }, 'Issue updated successfully');
});

// Delete issue (only by reporter or admin)
const deleteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  const user = await User.findById(req.userId);

  // Check authorization
  if (issue.reportedBy.toString() !== req.userId && !user.canModerate()) {
    throw new AuthorizationError('You can only delete your own issues');
  }

  await Issue.findByIdAndDelete(req.params.id);

  // Update user's issue count
  await User.findByIdAndUpdate(issue.reportedBy, {
    $inc: { 'stats.issuesReported': -1 }
  });

  sendSuccessResponse(res, null, 'Issue deleted successfully');
});

// Vote on issue
const voteOnIssue = asyncHandler(async (req, res) => {
  const { voteType } = req.body; // 'upvote', 'downvote', or 'remove'

  if (!['upvote', 'downvote', 'remove'].includes(voteType)) {
    throw new ValidationError('Invalid vote type');
  }

  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  // Prevent voting on own issues
  if (issue.reportedBy.toString() === req.userId) {
    throw new ValidationError('You cannot vote on your own issue');
  }

  // Remove existing vote and add new one
  issue.addVote(req.userId, voteType === 'remove' ? null : voteType);
  await issue.save();

  sendSuccessResponse(res, {
    upvoteCount: issue.upvoteCount,
    downvoteCount: issue.downvoteCount,
    netVotes: issue.netVotes,
    userVote: issue.getUserVote(req.userId)
  }, 'Vote recorded successfully');
});

// Add comment to issue
const addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    throw new ValidationError('Comment text is required');
  }

  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  issue.comments.push({
    user: req.userId,
    text: sanitizeInput(text)
  });

  await issue.save();

  // Populate the new comment
  await issue.populate('comments.user', 'name profilePicture');

  const newComment = issue.comments[issue.comments.length - 1];

  sendSuccessResponse(res, { comment: newComment }, 'Comment added successfully');
});

// Get user's issues
const getUserIssues = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = { reportedBy: req.userId };

  if (req.query.status) {
    query.status = req.query.status;
  }

  const issues = await Issue.find(query)
    .populate('assignedTo', 'name')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Issue.countDocuments(query);

  sendSuccessResponse(res, {
    issues,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  }, 'User issues retrieved successfully');
});

// Get issue statistics
const getIssueStats = asyncHandler(async (req, res) => {
  const stats = await Issue.getIssueStats();

  sendSuccessResponse(res, { stats }, 'Issue statistics retrieved successfully');
});

// Assign issue to user (admin only)
const assignIssue = asyncHandler(async (req, res) => {
  const { assignedTo, assignedDepartment, estimatedResolutionTime } = req.body;

  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    throw new NotFoundError('Issue not found');
  }

  if (assignedTo) {
    const assignee = await User.findById(assignedTo);
    if (!assignee) {
      throw new NotFoundError('Assigned user not found');
    }
    issue.assignedTo = assignedTo;
  }

  if (assignedDepartment) {
    issue.assignedDepartment = assignedDepartment;
  }

  if (estimatedResolutionTime) {
    issue.estimatedResolutionTime = estimatedResolutionTime;
  }

  // Update status to In Progress if it's currently Pending
  if (issue.status === 'Pending') {
    issue.status = 'In Progress';
  }

  await issue.save();

  sendSuccessResponse(res, { issue }, 'Issue assigned successfully');
});

module.exports = {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
  voteOnIssue,
  addComment,
  getUserIssues,
  getIssueStats,
  assignIssue
};