const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./modules/user/user.model');
const Issue = require('./modules/issues/issue.model');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Issue.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
    const admin = await User.create({
      name: 'System Administrator',
      email: process.env.ADMIN_EMAIL || 'admin@civicsetu.com',
      password: adminPassword,
      role: 'admin',
      phone: '+919876543210',
      isVerified: true,
      address: {
        city: 'Delhi',
        state: 'Delhi',
        country: 'India'
      }
    });
    console.log('Created admin user');

    // Create sample citizens
    const citizenPassword = await bcrypt.hash('password123', 12);
    const citizens = await User.create([
      {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@example.com',
        password: citizenPassword,
        role: 'citizen',
        phone: '+919876543211',
        address: {
          street: 'MG Road',
          city: 'Delhi',
          state: 'Delhi',
          country: 'India',
          zipCode: '110001'
        }
      },
      {
        name: 'Priya Sharma',
        email: 'priya.sharma@example.com',
        password: citizenPassword,
        role: 'citizen',
        phone: '+919876543212',
        address: {
          street: 'Park Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '400001'
        }
      },
      {
        name: 'Arjun Singh',
        email: 'arjun.singh@example.com',
        password: citizenPassword,
        role: 'citizen',
        phone: '+919876543213',
        address: {
          street: 'Brigade Road',
          city: 'Bangalore',
          state: 'Karnataka',
          country: 'India',
          zipCode: '560001'
        }
      }
    ]);
    console.log('Created sample citizens');

    // Create sample issues
    const sampleIssues = [
      {
        title: 'Bridge about to collapse',
        description: 'The old bridge on NH-8 shows significant structural damage. Cracks are visible and it poses a serious threat to commuters.',
        category: 'Infrastructure',
        priority: 'High',
        location: {
          type: 'Point',
          coordinates: [77.1025, 28.7041] // Delhi
        },
        address: {
          street: 'NH-8',
          city: 'Delhi',
          state: 'Delhi',
          country: 'India',
          formatted: 'NH-8, Delhi, Delhi, India'
        },
        reportedBy: citizens[0]._id,
        status: 'Pending'
      },
      {
        title: 'Manhole open and dangerous',
        description: 'Open manhole on busy street without any warning signs. Multiple vehicles have damaged tires.',
        category: 'Repairs',
        priority: 'High',
        location: {
          type: 'Point',
          coordinates: [72.8777, 19.0760] // Mumbai
        },
        address: {
          street: 'Marine Drive',
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          formatted: 'Marine Drive, Mumbai, Maharashtra, India'
        },
        reportedBy: citizens[1]._id,
        status: 'In Progress',
        assignedDepartment: 'Public Works'
      },
      {
        title: 'Large pothole on main road',
        description: 'Deep pothole causing traffic jams and vehicle damage. Needs immediate attention.',
        category: 'Repairs',
        priority: 'Medium',
        location: {
          type: 'Point',
          coordinates: [80.2707, 13.0827] // Chennai
        },
        address: {
          street: 'Anna Salai',
          city: 'Chennai',
          state: 'Tamil Nadu',
          country: 'India',
          formatted: 'Anna Salai, Chennai, Tamil Nadu, India'
        },
        reportedBy: citizens[2]._id,
        status: 'Resolved',
        actualResolutionTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Water leakage from main pipe',
        description: 'Continuous water leakage from the main supply pipe causing water wastage and road damage.',
        category: 'Utilities',
        priority: 'Medium',
        location: {
          type: 'Point',
          coordinates: [88.3639, 22.5726] // Kolkata
        },
        address: {
          street: 'Park Street',
          city: 'Kolkata',
          state: 'West Bengal',
          country: 'India',
          formatted: 'Park Street, Kolkata, West Bengal, India'
        },
        reportedBy: citizens[0]._id,
        status: 'Pending'
      },
      {
        title: 'Street lamp not working',
        description: 'Multiple street lamps are not working in residential area, making it unsafe during night.',
        category: 'Infrastructure',
        priority: 'Normal',
        location: {
          type: 'Point',
          coordinates: [77.5946, 12.9716] // Bangalore
        },
        address: {
          street: 'Koramangala',
          city: 'Bangalore',
          state: 'Karnataka',
          country: 'India',
          formatted: 'Koramangala, Bangalore, Karnataka, India'
        },
        reportedBy: citizens[2]._id,
        status: 'Resolved',
        actualResolutionTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Garbage not collected for days',
        description: 'Garbage has been piling up for over a week. Creating unhygienic conditions and bad smell.',
        category: 'Cleaning',
        priority: 'High',
        location: {
          type: 'Point',
          coordinates: [77.2090, 28.6139] // Delhi
        },
        address: {
          street: 'Connaught Place',
          city: 'Delhi',
          state: 'Delhi',
          country: 'India',
          formatted: 'Connaught Place, Delhi, Delhi, India'
        },
        reportedBy: citizens[1]._id,
        status: 'In Progress',
        assignedDepartment: 'Sanitation'
      }
    ];

    const issues = await Issue.create(sampleIssues);
    console.log('Created sample issues');

    // Add some votes and comments to issues
    for (let i = 0; i < issues.length; i++) {
      const issue = issues[i];

      // Add some upvotes
      const voterCount = Math.floor(Math.random() * 3) + 1;
      for (let j = 0; j < voterCount; j++) {
        const voter = citizens[j % citizens.length];
        if (voter._id.toString() !== issue.reportedBy.toString()) {
          issue.upvotes.push({ user: voter._id });
        }
      }

      // Add a comment
      if (i % 2 === 0) {
        issue.comments.push({
          user: citizens[(i + 1) % citizens.length]._id,
          text: 'I have also noticed this issue. Thanks for reporting!'
        });
      }

      await issue.save();
    }
    console.log('Added votes and comments to issues');

    // Update user stats
    for (const citizen of citizens) {
      const reportedCount = await Issue.countDocuments({ reportedBy: citizen._id });
      const resolvedCount = await Issue.countDocuments({
        reportedBy: citizen._id,
        status: 'Resolved'
      });

      citizen.stats.issuesReported = reportedCount;
      citizen.stats.issuesResolved = resolvedCount;
      await citizen.save();
    }
    console.log('Updated user statistics');

    console.log('\n=== SEED DATA COMPLETED ===');
    console.log('Admin Login:');
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log('\nSample Citizen Login:');
    console.log('Email: rajesh.kumar@example.com');
    console.log('Password: password123');
    console.log('\nDatabase seeded successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();