const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Issue title is required'],
    trim: true,
    maxLength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Issue description is required'],
    trim: true,
    maxLength: [2000, 'Description cannot exceed 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Issue category is required'],
    enum: {
      values: ['Cleaning', 'Infrastructure', 'Repairs', 'Safety', 'Utilities', 'Transportation', 'Other'],
      message: 'Please select a valid category'
    }
  },
  priority: {
    type: String,
    enum: {
      values: ['Low', 'Normal', 'Medium', 'High', 'Critical'],
      message: 'Please select a valid priority level'
    },
    default: 'Normal'
  },
  status: {
    type: String,
    enum: {
      values: ['Pending', 'In Progress', 'Resolved', 'Closed', 'Rejected'],
      message: 'Please select a valid status'
    },
    default: 'Pending'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Location coordinates are required'],
      validate: {
        validator: function (coords) {
          return coords.length === 2 &&
            coords[0] >= -180 && coords[0] <= 180 && // longitude
            coords[1] >= -90 && coords[1] <= 90;     // latitude
        },
        message: 'Invalid coordinates provided'
      }
    }
  },
  address: {
    street: String,
    city: String,
    state: String,
    country: { type: String, default: 'India' },
    zipCode: String,
    formatted: String // Full formatted address
  },
  images: [{
    type: String, // File paths
    validate: {
      validator: function (v) {
        return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(v);
      },
      message: 'Invalid image file format'
    }
  }],
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Reporter information is required']
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  assignedDepartment: {
    type: String,
    enum: ['Public Works', 'Sanitation', 'Transportation', 'Utilities', 'Safety', 'Other'],
    default: null
  },
  estimatedResolutionTime: {
    type: Number, // in hours
    default: null
  },
  actualResolutionTime: {
    type: Date,
    default: null
  },
  upvotes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  }],
  downvotes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true,
      maxLength: [500, 'Comment cannot exceed 500 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  resolutionNotes: {
    type: String,
    maxLength: [1000, 'Resolution notes cannot exceed 1000 characters']
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  urgencyScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
issueSchema.index({ location: '2dsphere' }); // Geospatial index
issueSchema.index({ status: 1, priority: 1 });
issueSchema.index({ category: 1 });
issueSchema.index({ reportedBy: 1 });
issueSchema.index({ assignedTo: 1 });
issueSchema.index({ createdAt: -1 });
issueSchema.index({ 'address.city': 1, 'address.state': 1 });

// Virtual for upvote count
issueSchema.virtual('upvoteCount').get(function () {
  return this.upvotes ? this.upvotes.length : 0;
});

// Virtual for downvote count
issueSchema.virtual('downvoteCount').get(function () {
  return this.downvotes ? this.downvotes.length : 0;
});

// Virtual for net votes (upvotes - downvotes)
issueSchema.virtual('netVotes').get(function () {
  return this.upvoteCount - this.downvoteCount;
});

// Virtual for comment count
issueSchema.virtual('commentCount').get(function () {
  return this.comments ? this.comments.length : 0;
});

// Virtual for time since creation
issueSchema.virtual('timeElapsed').get(function () {
  if (!this.createdAt) return null;

  const now = new Date();
  const diff = now - this.createdAt;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  return 'Less than an hour ago';
});

// Virtual for resolution time in hours
issueSchema.virtual('resolutionTimeInHours').get(function () {
  if (!this.actualResolutionTime || !this.createdAt) return null;

  const diff = this.actualResolutionTime - this.createdAt;
  return Math.round(diff / (1000 * 60 * 60)); // Convert to hours
});

// Pre-save middleware to calculate urgency score
issueSchema.pre('save', function (next) {
  // Calculate urgency score based on priority, votes, and time
  let score = 0;

  // Priority score (0-40 points)
  const priorityScores = {
    'Low': 10,
    'Normal': 20,
    'Medium': 30,
    'High': 35,
    'Critical': 40
  };
  score += priorityScores[this.priority] || 20;

  // Net votes score (0-30 points)
  const netVotes = this.upvoteCount - this.downvoteCount;
  score += Math.min(Math.max(netVotes * 2, 0), 30);

  // Time factor (0-30 points) - older issues get higher score
  if (this.createdAt) {
    const daysOld = (new Date() - this.createdAt) / (1000 * 60 * 60 * 24);
    score += Math.min(daysOld * 2, 30);
  }

  this.urgencyScore = Math.min(score, 100);
  next();
});

// Instance method to check if user has voted
issueSchema.methods.getUserVote = function (userId) {
  const upvoted = this.upvotes.some(vote => vote.user.toString() === userId.toString());
  const downvoted = this.downvotes.some(vote => vote.user.toString() === userId.toString());

  if (upvoted) return 'upvote';
  if (downvoted) return 'downvote';
  return null;
};

// Instance method to add vote
issueSchema.methods.addVote = function (userId, voteType) {
  // Remove existing vote
  this.upvotes = this.upvotes.filter(vote => vote.user.toString() !== userId.toString());
  this.downvotes = this.downvotes.filter(vote => vote.user.toString() !== userId.toString());

  // Add new vote
  if (voteType === 'upvote') {
    this.upvotes.push({ user: userId });
  } else if (voteType === 'downvote') {
    this.downvotes.push({ user: userId });
  }
};

// Static method to find nearby issues
issueSchema.statics.findNearby = function (longitude, latitude, maxDistance = 5000) {
  return this.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        $maxDistance: maxDistance // in meters
      }
    }
  });
};

// Static method to get issue statistics
issueSchema.statics.getIssueStats = async function () {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        totalIssues: { $sum: 1 },
        pendingIssues: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] } },
        inProgressIssues: { $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] } },
        resolvedIssues: { $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] } },
        highPriorityIssues: { $sum: { $cond: [{ $in: ['$priority', ['High', 'Critical']] }, 1, 0] } }
      }
    }
  ]);

  const categoryStats = await this.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  return {
    overview: stats[0] || {
      totalIssues: 0,
      pendingIssues: 0,
      inProgressIssues: 0,
      resolvedIssues: 0,
      highPriorityIssues: 0
    },
    byCategory: categoryStats
  };
};

module.exports = mongoose.model('Issue', issueSchema);