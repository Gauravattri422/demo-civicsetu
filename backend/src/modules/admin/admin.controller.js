const Issue = require('../issues/issue.model');
const User = require('../user/user.model');
const { AuditLog, AdminSettings, SystemNotification, MaintenanceMode } = require('./admin.model');
const {
  sendSuccessResponse,
  sendErrorResponse,
  asyncHandler
} = require('../../utils/errorHandler');

// Get admin dashboard statistics
const getAdminStats = asyncHandler(async (req, res) => {
  // Get issue statistics
  const issueStats = await Issue.getIssueStats();

  // Get user statistics
  const userStats = await User.getUserStats();

  // Get recent activities (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentIssues = await Issue.countDocuments({
    createdAt: { $gte: thirtyDaysAgo }
  });

  const recentUsers = await User.countDocuments({
    createdAt: { $gte: thirtyDaysAgo }
  });

  // Get priority distribution
  const priorityStats = await Issue.aggregate([
    {
      $group: {
        _id: '$priority',
        count: { $sum: 1 }
      }
    }
  ]);

  // Get status distribution over time (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const statusTrends = await Issue.aggregate([
    {
      $match: {
        createdAt: { $gte: sevenDaysAgo }
      }
    },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          status: '$status'
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { '_id.date': 1 }
    }
  ]);

  // Get top contributors (users with most issues reported)
  const topContributors = await User.aggregate([
    {
      $match: {
        'stats.issuesReported': { $gt: 0 }
      }
    },
    {
      $sort: { 'stats.issuesReported': -1 }
    },
    {
      $limit: 5
    },
    {
      $project: {
        name: 1,
        email: 1,
        issuesReported: '$stats.issuesReported',
        issuesResolved: '$stats.issuesResolved'
      }
    }
  ]);

  // Get department workload
  const departmentWorkload = await Issue.aggregate([
    {
      $match: {
        assignedDepartment: { $ne: null },
        status: { $in: ['Pending', 'In Progress'] }
      }
    },
    {
      $group: {
        _id: '$assignedDepartment',
        count: { $sum: 1 }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  sendSuccessResponse(res, {
    overview: {
      ...issueStats.overview,
      ...userStats,
      recentIssues,
      recentUsers
    },
    issuesByCategory: issueStats.byCategory,
    issuesByPriority: priorityStats,
    statusTrends,
    topContributors,
    departmentWorkload
  }, 'Admin statistics retrieved successfully');
});

// Get detailed issue analytics
const getIssueAnalytics = asyncHandler(async (req, res) => {
  const { timeframe = '30d' } = req.query;

  // Calculate date range
  let startDate = new Date();
  switch (timeframe) {
    case '7d':
      startDate.setDate(startDate.getDate() - 7);
      break;
    case '30d':
      startDate.setDate(startDate.getDate() - 30);
      break;
    case '90d':
      startDate.setDate(startDate.getDate() - 90);
      break;
    case '1y':
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;
    default:
      startDate.setDate(startDate.getDate() - 30);
  }

  // Issues created over time
  const issuesOverTime = await Issue.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { '_id': 1 }
    }
  ]);

  // Resolution rate over time
  const resolutionRate = await Issue.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        total: { $sum: 1 },
        resolved: {
          $sum: {
            $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0]
          }
        }
      }
    },
    {
      $project: {
        _id: 1,
        total: 1,
        resolved: 1,
        rate: {
          $cond: [
            { $eq: ['$total', 0] },
            0,
            { $multiply: [{ $divide: ['$resolved', '$total'] }, 100] }
          ]
        }
      }
    },
    {
      $sort: { '_id': 1 }
    }
  ]);

  // Average resolution time by category
  const resolutionTimeByCategory = await Issue.aggregate([
    {
      $match: {
        status: 'Resolved',
        actualResolutionTime: { $ne: null },
        createdAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: '$category',
        avgResolutionHours: {
          $avg: {
            $divide: [
              { $subtract: ['$actualResolutionTime', '$createdAt'] },
              1000 * 60 * 60 // Convert to hours
            ]
          }
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { avgResolutionHours: 1 }
    }
  ]);

  // Geographic distribution
  const geographicDistribution = await Issue.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: {
          city: '$address.city',
          state: '$address.state'
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { count: -1 }
    },
    {
      $limit: 10
    }
  ]);

  sendSuccessResponse(res, {
    timeframe,
    issuesOverTime,
    resolutionRate,
    resolutionTimeByCategory,
    geographicDistribution
  }, 'Issue analytics retrieved successfully');
});

// Get system performance metrics
const getSystemMetrics = asyncHandler(async (req, res) => {
  // Database size and collection stats
  const issueCount = await Issue.countDocuments();
  const userCount = await User.countDocuments();

  // Recent performance indicators
  const last24Hours = new Date();
  last24Hours.setHours(last24Hours.getHours() - 24);

  const recentActivity = {
    newIssues: await Issue.countDocuments({ createdAt: { $gte: last24Hours } }),
    newUsers: await User.countDocuments({ createdAt: { $gte: last24Hours } }),
    resolvedIssues: await Issue.countDocuments({
      actualResolutionTime: { $gte: last24Hours }
    })
  };

  // System health indicators
  const pendingIssuesCount = await Issue.countDocuments({ status: 'Pending' });
  const overdueIssues = await Issue.countDocuments({
    status: { $in: ['Pending', 'In Progress'] },
    createdAt: { $lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } // Older than 7 days
  });

  // User engagement metrics
  const activeUsers = await User.countDocuments({
    lastLogin: {
      $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
    }
  });

  sendSuccessResponse(res, {
    database: {
      totalIssues: issueCount,
      totalUsers: userCount
    },
    recentActivity,
    systemHealth: {
      pendingIssues: pendingIssuesCount,
      overdueIssues,
      healthScore: Math.max(0, 100 - (overdueIssues * 2)) // Simple health score
    },
    userEngagement: {
      activeUsers,
      engagementRate: userCount > 0 ? Math.round((activeUsers / userCount) * 100) : 0
    }
  }, 'System metrics retrieved successfully');
});

// Get export data for reports
const getExportData = asyncHandler(async (req, res) => {
  const { type, format, startDate, endDate } = req.query;

  let dateFilter = {};
  if (startDate || endDate) {
    dateFilter.createdAt = {};
    if (startDate) dateFilter.createdAt.$gte = new Date(startDate);
    if (endDate) dateFilter.createdAt.$lte = new Date(endDate);
  }

  let data = [];

  switch (type) {
    case 'issues':
      data = await Issue.find(dateFilter)
        .populate('reportedBy', 'name email')
        .populate('assignedTo', 'name email')
        .select('-comments -upvotes -downvotes')
        .lean();
      break;

    case 'users':
      data = await User.find(dateFilter)
        .select('-password')
        .lean();
      break;

    case 'analytics':
      // Provide aggregated analytics data
      data = {
        issueStats: await Issue.getIssueStats(),
        userStats: await User.getUserStats(),
        categoryDistribution: await Issue.aggregate([
          { $match: dateFilter },
          { $group: { _id: '$category', count: { $sum: 1 } } }
        ])
      };
      break;

    default:
      throw new ValidationError('Invalid export type');
  }

  sendSuccessResponse(res, {
    type,
    format,
    data,
    exportedAt: new Date(),
    recordCount: Array.isArray(data) ? data.length : 1
  }, 'Export data retrieved successfully');
});

// Send system notifications/alerts
const sendSystemAlert = asyncHandler(async (req, res) => {
  const { type, message, targetUsers, priority } = req.body;

  // This is a placeholder for notification system
  // In a real implementation, you would integrate with email/SMS/push notification services

  const alert = {
    id: Date.now(),
    type,
    message,
    targetUsers,
    priority,
    sentBy: req.userId,
    sentAt: new Date()
  };

  // Log the alert (in a real system, save to database)
  console.log('System Alert:', alert);

  sendSuccessResponse(res, { alert }, 'System alert sent successfully');
});

module.exports = {
  getAdminStats,
  getIssueAnalytics,
  getSystemMetrics,
  getExportData,
  sendSystemAlert
};