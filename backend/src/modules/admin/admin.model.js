const mongoose = require('mongoose');

// Admin Settings Schema
const adminSettingsSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['system', 'security', 'notifications', 'features', 'appearance'],
    default: 'system'
  },
  isPublic: {
    type: Boolean,
    default: false // Whether this setting can be viewed by non-admins
  },
  lastModifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// System Audit Log Schema
const auditLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'user_created', 'user_updated', 'user_deleted', 'user_role_changed',
      'issue_created', 'issue_updated', 'issue_deleted', 'issue_assigned',
      'settings_changed', 'system_backup', 'data_export',
      'login_attempt', 'password_changed', 'account_locked'
    ]
  },
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  targetUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  targetIssue: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Issue'
  },
  details: {
    type: mongoose.Schema.Types.Mixed
  },
  ipAddress: String,
  userAgent: String,
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low'
  }
}, {
  timestamps: true
});

// System Notifications Schema
const systemNotificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxLength: 200
  },
  message: {
    type: String,
    required: true,
    maxLength: 1000
  },
  type: {
    type: String,
    enum: ['info', 'warning', 'error', 'success', 'maintenance'],
    default: 'info'
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },
  targetAudience: {
    type: String,
    enum: ['all', 'admins', 'moderators', 'citizens'],
    default: 'all'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  readBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    readAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// System Maintenance Mode Schema
const maintenanceModeSchema = new mongoose.Schema({
  isEnabled: {
    type: Boolean,
    default: false
  },
  startTime: Date,
  endTime: Date,
  reason: {
    type: String,
    required: true
  },
  message: {
    type: String,
    default: 'System is under maintenance. Please try again later.'
  },
  enabledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  bypassUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Indexes
adminSettingsSchema.index({ category: 1 });

auditLogSchema.index({ performedBy: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });
auditLogSchema.index({ severity: 1, createdAt: -1 });
auditLogSchema.index({ createdAt: -1 });

systemNotificationSchema.index({ targetAudience: 1, isActive: 1 });
systemNotificationSchema.index({ priority: 1, createdAt: -1 });
systemNotificationSchema.index({ isActive: 1, startDate: 1, endDate: 1 });

// Static methods for AdminSettings
adminSettingsSchema.statics.getSetting = async function (key) {
  const setting = await this.findOne({ key });
  return setting ? setting.value : null;
};

adminSettingsSchema.statics.setSetting = async function (key, value, description, category = 'system', modifiedBy) {
  return this.findOneAndUpdate(
    { key },
    {
      value,
      description,
      category,
      lastModifiedBy: modifiedBy
    },
    {
      upsert: true,
      new: true
    }
  );
};

adminSettingsSchema.statics.getPublicSettings = function () {
  return this.find({ isPublic: true }).select('key value description');
};

// Static methods for AuditLog
auditLogSchema.statics.logAction = function (action, performedBy, details = {}) {
  return this.create({
    action,
    performedBy,
    details,
    ipAddress: details.ip,
    userAgent: details.userAgent,
    targetUser: details.targetUser,
    targetIssue: details.targetIssue,
    severity: details.severity || 'low'
  });
};

auditLogSchema.statics.getRecentActivity = function (limit = 50) {
  return this.find()
    .populate('performedBy', 'name email')
    .populate('targetUser', 'name email')
    .populate('targetIssue', 'title')
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static methods for SystemNotification
systemNotificationSchema.statics.getActiveNotifications = function (audience = 'all') {
  const now = new Date();
  return this.find({
    isActive: true,
    startDate: { $lte: now },
    $or: [
      { endDate: null },
      { endDate: { $gte: now } }
    ],
    $or: [
      { targetAudience: 'all' },
      { targetAudience: audience }
    ]
  }).sort({ priority: 1, createdAt: -1 });
};

systemNotificationSchema.statics.markAsRead = function (notificationId, userId) {
  return this.findByIdAndUpdate(
    notificationId,
    {
      $addToSet: {
        readBy: {
          user: userId,
          readAt: new Date()
        }
      }
    }
  );
};

// Static methods for MaintenanceMode
maintenanceModeSchema.statics.isMaintenanceActive = async function () {
  const maintenance = await this.findOne().sort({ createdAt: -1 });
  if (!maintenance || !maintenance.isEnabled) return false;

  const now = new Date();
  if (maintenance.endTime && now > maintenance.endTime) {
    // Auto-disable expired maintenance
    maintenance.isEnabled = false;
    await maintenance.save();
    return false;
  }

  return true;
};

maintenanceModeSchema.statics.enableMaintenance = function (reason, message, endTime, enabledBy, bypassUsers = []) {
  return this.create({
    isEnabled: true,
    startTime: new Date(),
    endTime,
    reason,
    message,
    enabledBy,
    bypassUsers
  });
};

// Export models
const AdminSettings = mongoose.model('AdminSettings', adminSettingsSchema);
const AuditLog = mongoose.model('AuditLog', auditLogSchema);
const SystemNotification = mongoose.model('SystemNotification', systemNotificationSchema);
const MaintenanceMode = mongoose.model('MaintenanceMode', maintenanceModeSchema);

module.exports = {
  AdminSettings,
  AuditLog,
  SystemNotification,
  MaintenanceMode
};