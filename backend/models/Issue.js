import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: [
      'Infrastructure',
      'Repairs',
      'Cleaning',
      'Water Supply',
      'Electricity',
      'Roads',
      'Sanitation',
      'Public Transport',
      'Parks & Recreation',
      'Other'
    ]
  },
  priority: {
    type: String,
    enum: ['Low', 'Normal', 'Medium', 'High', 'Critical'],
    default: 'Normal'
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Under Review', 'Resolved', 'Rejected', 'Closed'],
    default: 'Pending'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Please add coordinates']
    }
  },
  address: {
    type: String,
    required: [true, 'Please add an address'],
    maxlength: [200, 'Address cannot be more than 200 characters']
  },
  images: [{
    url: String,
    publicId: String,
    caption: String
  }],
  reportedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'Admin'
  },
  upvotes: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    admin: {
      type: mongoose.Schema.ObjectId,
      ref: 'Admin'
    },
    text: {
      type: String,
      required: true,
      maxlength: [500, 'Comment cannot be more than 500 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  updates: [{
    text: {
      type: String,
      required: true,
      maxlength: [500, 'Update cannot be more than 500 characters']
    },
    updatedBy: {
      type: mongoose.Schema.ObjectId,
      refPath: 'updates.updatedByModel'
    },
    updatedByModel: {
      type: String,
      required: true,
      enum: ['User', 'Admin']
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Under Review', 'Resolved', 'Rejected', 'Closed']
    },
    images: [{
      url: String,
      publicId: String
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  estimatedResolutionDate: Date,
  actualResolutionDate: Date,
  tags: [String],
  isPublic: {
    type: Boolean,
    default: true
  },
  urgencyScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  views: {
    type: Number,
    default: 0
  },
  sharesCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create geospatial index for location
issueSchema.index({ location: '2dsphere' });
issueSchema.index({ category: 1, status: 1 });
issueSchema.index({ reportedBy: 1, createdAt: -1 });
issueSchema.index({ assignedTo: 1, status: 1 });

// Virtual for upvote count
issueSchema.virtual('upvoteCount').get(function () {
  return this.upvotes ? this.upvotes.length : 0;
});

// Virtual for comment count
issueSchema.virtual('commentCount').get(function () {
  return this.comments ? this.comments.length : 0;
});

// Calculate urgency score based on various factors
issueSchema.methods.calculateUrgencyScore = function () {
  let score = 0;

  // Priority weight
  const priorityWeights = {
    'Low': 10,
    'Normal': 25,
    'Medium': 50,
    'High': 75,
    'Critical': 100
  };
  score += priorityWeights[this.priority] || 25;

  // Upvotes weight (more upvotes = more urgent)
  score += Math.min(this.upvoteCount * 2, 30);

  // Age weight (older issues get slightly higher priority)
  const ageInDays = (Date.now() - this.createdAt) / (1000 * 60 * 60 * 24);
  score += Math.min(ageInDays, 20);

  // Category-specific weights
  const categoryWeights = {
    'Infrastructure': 15,
    'Water Supply': 20,
    'Sanitation': 18,
    'Electricity': 15,
    'Roads': 12,
    'Cleaning': 8,
    'Other': 5
  };
  score += categoryWeights[this.category] || 10;

  this.urgencyScore = Math.min(score, 100);
  return this.urgencyScore;
};

// Pre-save middleware to calculate urgency score
issueSchema.pre('save', function (next) {
  if (this.isModified('priority') || this.isModified('upvotes') || this.isNew) {
    this.calculateUrgencyScore();
  }
  next();
});

export default mongoose.model('Issue', issueSchema);