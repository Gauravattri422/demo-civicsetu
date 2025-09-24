// Export all middleware modules for easy importing
module.exports = {
  // Authentication and Authorization
  ...require('./auth.middleware'),

  // Rate Limiting
  ...require('./rateLimiter.middleware'),

  // Common Middleware
  ...require('./common.middleware'),

  // Validation Middleware
  ...require('./validation.middleware'),

  // File Upload Middleware
  ...require('./upload.middleware')
};