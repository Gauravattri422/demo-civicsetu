const validator = require('validator');

// Validation functions
const validateEmail = (email) => {
  return validator.isEmail(email);
};

const validatePassword = (password) => {
  // Password should be at least 6 characters long
  return password && password.length >= 6;
};

const validatePhoneNumber = (phone) => {
  // Basic phone number validation (adjust based on requirements)
  return validator.isMobilePhone(phone, 'any');
};

const validateCoordinates = (lat, lng) => {
  return (
    lat !== null &&
    lng !== null &&
    !isNaN(lat) &&
    !isNaN(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
};

const validateIssueCategory = (category) => {
  const validCategories = [
    'Cleaning',
    'Infrastructure',
    'Repairs',
    'Safety',
    'Utilities',
    'Transportation',
    'Other'
  ];
  return validCategories.includes(category);
};

const validateIssuePriority = (priority) => {
  const validPriorities = ['Low', 'Normal', 'Medium', 'High', 'Critical'];
  return validPriorities.includes(priority);
};

const validateIssueStatus = (status) => {
  const validStatuses = ['Pending', 'In Progress', 'Resolved', 'Closed', 'Rejected'];
  return validStatuses.includes(status);
};

// Sanitization functions
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return validator.escape(input.trim());
};

const sanitizeHtml = (input) => {
  if (typeof input !== 'string') return input;
  // Remove HTML tags and entities
  return input.replace(/<[^>]*>/g, '').trim();
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateCoordinates,
  validateIssueCategory,
  validateIssuePriority,
  validateIssueStatus,
  sanitizeInput,
  sanitizeHtml
};