import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const adminSchema = new mongoose.Schema({
  corporationName: {
    type: String,
    required: [true, 'Please add a corporation name'],
    maxlength: [100, 'Corporation name cannot be more than 100 characters']
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
    maxlength: [100, 'Location cannot be more than 100 characters']
  },
  headName: {
    type: String,
    required: [true, 'Please add head name'],
    maxlength: [50, 'Head name cannot be more than 50 characters']
  },
  headAadhar: {
    type: String,
    required: [true, 'Please add head Aadhar number'],
    match: [/^[0-9]{12}$/, 'Please add a valid 12-digit Aadhar number']
  },
  workers: {
    sanitation: {
      type: Number,
      required: [true, 'Please add number of sanitation workers'],
      min: [0, 'Number of workers cannot be negative']
    },
    water: {
      type: Number,
      required: [true, 'Please add number of water workers'],
      min: [0, 'Number of workers cannot be negative']
    },
    roads: {
      type: Number,
      required: [true, 'Please add number of road workers'],
      min: [0, 'Number of workers cannot be negative']
    }
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    match: [/^\+91[0-9]{10}$/, 'Please add a valid Indian phone number']
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  issuesManaged: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Issue'
  }],
  coverageArea: {
    type: {
      type: String,
      enum: ['Polygon'],
      default: 'Polygon'
    },
    coordinates: {
      type: [[[Number]]], // GeoJSON Polygon format
      required: true
    }
  },
  role: {
    type: String,
    enum: ['admin'],
    default: 'admin'
  }
}, {
  timestamps: true
});

// Create geospatial index for coverage area
adminSchema.index({ coverageArea: '2dsphere' });

// Encrypt password using bcrypt
adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Sign JWT and return
adminSchema.methods.getSignedJwtToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// Match user entered password to hashed password in database
adminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Admin', adminSchema);