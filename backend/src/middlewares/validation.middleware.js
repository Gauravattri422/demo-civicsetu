const { ValidationError } = require('../utils/errorHandler');
const {
  validateEmail,
  validatePassword,
  validateCoordinates,
  validateIssueCategory,
  validateIssuePriority,
  validateIssueStatus,
  sanitizeInput
} = require('../utils/validation');

// Validation middleware for user registration
const validateRegistration = (req, res, next) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    return next(new ValidationError('Name, email, and password are required'));
  }

  if (!validateEmail(email)) {
    return next(new ValidationError('Please provide a valid email address'));
  }

  if (!validatePassword(password)) {
    return next(new ValidationError('Password must be at least 6 characters long'));
  }

  // Sanitize inputs
  req.body.name = sanitizeInput(name);
  req.body.email = email.toLowerCase().trim();

  next();
};

// Validation middleware for user login
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ValidationError('Email and password are required'));
  }

  if (!validateEmail(email)) {
    return next(new ValidationError('Please provide a valid email address'));
  }

  req.body.email = email.toLowerCase().trim();

  next();
};

// Validation middleware for issue creation
const validateIssueCreation = (req, res, next) => {
  const { title, description, category, priority, location } = req.body;

  if (!title || !description || !category) {
    return next(new ValidationError('Title, description, and category are required'));
  }

  if (!validateIssueCategory(category)) {
    return next(new ValidationError('Invalid category provided'));
  }

  if (priority && !validateIssuePriority(priority)) {
    return next(new ValidationError('Invalid priority level'));
  }

  if (!location || !location.coordinates || location.coordinates.length !== 2) {
    return next(new ValidationError('Valid location coordinates are required'));
  }

  const [lng, lat] = location.coordinates;
  if (!validateCoordinates(lat, lng)) {
    return next(new ValidationError('Invalid coordinates provided'));
  }

  // Sanitize inputs
  req.body.title = sanitizeInput(title);
  req.body.description = sanitizeInput(description);

  next();
};

// Validation middleware for issue updates
const validateIssueUpdate = (req, res, next) => {
  const { title, description, category, priority, status } = req.body;

  if (title) {
    req.body.title = sanitizeInput(title);
  }

  if (description) {
    req.body.description = sanitizeInput(description);
  }

  if (category && !validateIssueCategory(category)) {
    return next(new ValidationError('Invalid category provided'));
  }

  if (priority && !validateIssuePriority(priority)) {
    return next(new ValidationError('Invalid priority level'));
  }

  if (status && !validateIssueStatus(status)) {
    return next(new ValidationError('Invalid status provided'));
  }

  next();
};

// Validation middleware for comments
const validateComment = (req, res, next) => {
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return next(new ValidationError('Comment text is required'));
  }

  if (text.length > 500) {
    return next(new ValidationError('Comment cannot exceed 500 characters'));
  }

  req.body.text = sanitizeInput(text);

  next();
};

// Validation middleware for vote
const validateVote = (req, res, next) => {
  const { voteType } = req.body;

  if (!['upvote', 'downvote', 'remove'].includes(voteType)) {
    return next(new ValidationError('Invalid vote type. Must be "upvote", "downvote", or "remove"'));
  }

  next();
};

// Request logger middleware
const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`);
  });

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateIssueCreation,
  validateIssueUpdate,
  validateComment,
  validateVote,
  requestLogger
};