# Middlewares Documentation

This document explains the organized middleware structure in the `src/middlewares/` folder.

## Folder Structure

```
src/middlewares/
├── index.js                    # Central export file for all middlewares
├── auth.middleware.js          # Authentication and authorization
├── rateLimiter.middleware.js   # Rate limiting configurations
├── common.middleware.js        # Common utilities and logging
├── validation.middleware.js    # Input validation middlewares
└── upload.middleware.js        # File upload handling
```

## Middleware Files

### 1. `auth.middleware.js`
Handles authentication and authorization logic.

**Functions:**
- `generateToken(userId)` - Generates JWT tokens
- `authenticateToken` - Verifies JWT tokens
- `requireAdmin` - Requires admin role
- `requireModerator` - Requires moderator or admin role
- `optionalAuth` - Optional authentication (doesn't fail if no token)

**Usage:**
```javascript
const { authenticateToken, requireAdmin } = require('../../middlewares');

router.get('/protected', authenticateToken, handler);
router.get('/admin-only', authenticateToken, requireAdmin, handler);
```

### 2. `rateLimiter.middleware.js`
Provides different rate limiting configurations for various routes.

**Limiters:**
- `generalLimiter` - 100 requests per 15 minutes (general use)
- `authLimiter` - 5 requests per 15 minutes (authentication routes)
- `uploadLimiter` - 20 uploads per hour
- `issueLimiter` - 10 issue reports per hour

**Usage:**
```javascript
const { authLimiter, issueLimiter } = require('../../middlewares');

router.post('/login', authLimiter, loginHandler);
router.post('/issues', issueLimiter, createIssueHandler);
```

### 3. `common.middleware.js`
Contains common middleware functions used across the application.

**Functions:**
- `requestLogger` - Logs all incoming requests with response time
- `errorHandler` - Centralized error handling with detailed logging
- `notFoundHandler` - Handles 404 responses
- `securityHeaders` - Adds security headers to responses
- `requestId` - Adds unique request ID for tracking

**Usage:**
```javascript
const { errorHandler, notFoundHandler } = require('../../middlewares');

// Applied in server.js
app.use(errorHandler);
app.use(notFoundHandler);
```

### 4. `validation.middleware.js`
Provides input validation for different routes.

**Validators:**
- `validateRegistration` - Validates user registration data
- `validateLogin` - Validates login credentials
- `validateIssueCreation` - Validates issue creation data
- `validateIssueUpdate` - Validates issue update data
- `validateComment` - Validates comment data
- `validateVote` - Validates voting data

**Usage:**
```javascript
const { validateRegistration, validateIssueCreation } = require('../../middlewares');

router.post('/register', validateRegistration, registerHandler);
router.post('/issues', validateIssueCreation, createIssueHandler);
```

### 5. `upload.middleware.js`
Handles file upload configurations with different settings.

**Upload Types:**
- `uploadSingle(fieldName, type)` - Single file upload
- `uploadMultiple(fieldName, maxCount, type)` - Multiple file upload
- `uploadProfilePic` - Profile picture upload (2MB limit)
- `handleMulterError` - Handles multer-specific errors

**File Types:**
- `image` - For image files (5MB limit, 5 files max)
- `document` - For PDF/Word documents (10MB limit, 3 files max)

**Usage:**
```javascript
const { uploadMultiple, uploadProfilePic } = require('../../middlewares');

router.post('/issues', uploadMultiple('images', 5), handler);
router.post('/profile/picture', uploadProfilePic, handler);
```

## Central Index File

The `index.js` file exports all middleware functions, allowing for convenient importing:

```javascript
// Import specific middlewares
const { authenticateToken, validateLogin } = require('../../middlewares');

// Or import all middlewares
const middlewares = require('../../middlewares');
```

## Route Integration Examples

### Authentication Routes
```javascript
const { 
  authLimiter,
  validateRegistration,
  validateLogin,
  authenticateToken 
} = require('../../middlewares');

// Apply rate limiting to all auth routes
router.use(authLimiter);

// Public routes with validation
router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);

// Protected routes
router.use(authenticateToken);
router.get('/profile', getProfile);
```

### Issue Routes
```javascript
const { 
  authenticateToken,
  optionalAuth,
  issueLimiter,
  uploadMultiple,
  validateIssueCreation,
  validateVote
} = require('../../middlewares');

// Public routes
router.get('/', optionalAuth, getIssues);

// Protected routes
router.use(authenticateToken);
router.post('/', issueLimiter, uploadMultiple('images', 5), validateIssueCreation, createIssue);
router.post('/:id/vote', validateVote, voteOnIssue);
```

### Admin Routes
```javascript
const { authenticateToken, requireAdmin } = require('../../middlewares');

// All admin routes require authentication and admin role
router.use(authenticateToken);
router.use(requireAdmin);

router.get('/stats', getAdminStats);
router.get('/analytics', getIssueAnalytics);
```

## Server Configuration

The main server file uses middlewares in this order:

```javascript
const { 
  generalLimiter,
  requestLogger,
  errorHandler,
  notFoundHandler,
  securityHeaders,
  requestId,
  handleMulterError
} = require('./middlewares');

// Request tracking and logging
app.use(requestId);
app.use(requestLogger);

// Security
app.use(helmet());
app.use(securityHeaders);

// Rate limiting
app.use(generalLimiter);

// CORS and body parsing
app.use(cors());
app.use(express.json());

// File upload error handling
app.use(handleMulterError);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/admin', adminRoutes);

// Error handling (must be last)
app.use(errorHandler);
app.use(notFoundHandler);
```

## Benefits of This Structure

1. **Separation of Concerns**: Each middleware file has a specific purpose
2. **Reusability**: Middlewares can be easily reused across different routes
3. **Maintainability**: Easy to find and modify specific middleware logic
4. **Scalability**: Easy to add new middlewares or modify existing ones
5. **Testing**: Individual middlewares can be tested independently
6. **Documentation**: Clear structure makes it easy to understand the codebase

## Security Features

- **Rate Limiting**: Prevents abuse and DOS attacks
- **Input Validation**: Validates and sanitizes all inputs
- **File Upload Security**: Restricts file types and sizes
- **Authentication**: JWT-based authentication with proper error handling
- **Authorization**: Role-based access control
- **Security Headers**: Adds security headers to prevent common attacks
- **Request Logging**: Logs all requests for monitoring and debugging

This middleware structure provides a robust, secure, and maintainable foundation for the CivicSetu backend API.