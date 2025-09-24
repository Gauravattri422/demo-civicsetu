const mongoose = require('mongoose');

// Refresh Token Schema
const refreshTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 0 } // MongoDB will automatically delete expired documents
  },
  isRevoked: {
    type: Boolean,
    default: false
  },
  deviceInfo: {
    userAgent: String,
    ip: String,
    device: String
  }
}, {
  timestamps: true
});

// Password Reset Token Schema
const passwordResetTokenSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  token: {
    type: String,
    required: true,
    unique: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 0 }
  },
  isUsed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Email Verification Token Schema
const emailVerificationTokenSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  token: {
    type: String,
    required: true,
    unique: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 0 }
  },
  isUsed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Login Attempt Schema (for security tracking)
const loginAttemptSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  ip: {
    type: String,
    required: true
  },
  userAgent: String,
  isSuccessful: {
    type: Boolean,
    required: true
  },
  failureReason: {
    type: String,
    enum: ['invalid_email', 'invalid_password', 'account_locked', 'account_disabled'],
    required: function () {
      return !this.isSuccessful;
    }
  },
  attemptedAt: {
    type: Date,
    default: Date.now,
    expires: 86400 // Keep login attempts for 24 hours
  }
});

// Account lockout tracking
const accountLockoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lockedAt: {
    type: Date,
    default: Date.now
  },
  lockedUntil: {
    type: Date,
    required: true
  },
  lockoutReason: {
    type: String,
    enum: ['failed_login_attempts', 'security_breach', 'admin_action'],
    default: 'failed_login_attempts'
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Indexes for better performance
refreshTokenSchema.index({ userId: 1, isRevoked: 1 });

passwordResetTokenSchema.index({ userId: 1, isUsed: 1 });

emailVerificationTokenSchema.index({ userId: 1, isUsed: 1 });

loginAttemptSchema.index({ email: 1, attemptedAt: -1 });
loginAttemptSchema.index({ ip: 1, attemptedAt: -1 });

accountLockoutSchema.index({ userId: 1, isActive: 1 });
accountLockoutSchema.index({ lockedUntil: 1, isActive: 1 });

// Methods for RefreshToken
refreshTokenSchema.methods.isExpired = function () {
  return this.expiresAt < new Date();
};

refreshTokenSchema.methods.revoke = function () {
  this.isRevoked = true;
  return this.save();
};

// Static methods for RefreshToken
refreshTokenSchema.statics.cleanupExpired = function () {
  return this.deleteMany({
    $or: [
      { expiresAt: { $lte: new Date() } },
      { isRevoked: true }
    ]
  });
};

// Methods for PasswordResetToken
passwordResetTokenSchema.methods.isExpired = function () {
  return this.expiresAt < new Date();
};

passwordResetTokenSchema.methods.markAsUsed = function () {
  this.isUsed = true;
  return this.save();
};

// Static methods for LoginAttempt
loginAttemptSchema.statics.getFailedAttempts = function (email, timeWindow = 15 * 60 * 1000) {
  const since = new Date(Date.now() - timeWindow);
  return this.countDocuments({
    email,
    isSuccessful: false,
    attemptedAt: { $gte: since }
  });
};

loginAttemptSchema.statics.getFailedAttemptsFromIP = function (ip, timeWindow = 15 * 60 * 1000) {
  const since = new Date(Date.now() - timeWindow);
  return this.countDocuments({
    ip,
    isSuccessful: false,
    attemptedAt: { $gte: since }
  });
};

// Static methods for AccountLockout
accountLockoutSchema.statics.isAccountLocked = async function (userId) {
  const lockout = await this.findOne({
    userId,
    isActive: true,
    lockedUntil: { $gt: new Date() }
  });
  return !!lockout;
};

accountLockoutSchema.statics.lockAccount = function (userId, duration = 15 * 60 * 1000, reason = 'failed_login_attempts') {
  const lockedUntil = new Date(Date.now() + duration);
  return this.create({
    userId,
    lockedUntil,
    lockoutReason: reason
  });
};

// Export models
const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
const PasswordResetToken = mongoose.model('PasswordResetToken', passwordResetTokenSchema);
const EmailVerificationToken = mongoose.model('EmailVerificationToken', emailVerificationTokenSchema);
const LoginAttempt = mongoose.model('LoginAttempt', loginAttemptSchema);
const AccountLockout = mongoose.model('AccountLockout', accountLockoutSchema);

module.exports = {
  RefreshToken,
  PasswordResetToken,
  EmailVerificationToken,
  LoginAttempt,
  AccountLockout
};