const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/database');
const { generalLimiter } = require('./middlewares/rateLimiter.middleware');
const { requestLogger, errorHandler, notFoundHandler, securityHeaders, requestId } = require('./middlewares/common.middleware');
const { handleMulterError } = require('./middlewares/upload.middleware');

const app = express();

// Connect to MongoDB
connectDB();

// Request ID for tracking
app.use(requestId);

// Request logging
app.use(requestLogger);

// Security middleware
app.use(helmet());
app.use(securityHeaders);

// Rate limiting
app.use(generalLimiter);

// CORS middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// File upload error handling
app.use(handleMulterError);

// Routes
app.use('/api/auth', require('./modules/auth/auth.routes'));
app.use('/api/users', require('./modules/user/user.routes'));
app.use('/api/issues', require('./modules/issues/issue.routes'));
app.use('/api/admin', require('./modules/admin/admin.routes'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use(notFoundHandler);
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;