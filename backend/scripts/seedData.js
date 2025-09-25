import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Admin from '../models/Admin.js';
import Issue from '../models/Issue.js';
import connectDB from '../config/database.js';

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Admin.deleteMany();
    await Issue.deleteMany();

    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        name: 'John Doe',
        username: 'johndoe',
        email: 'john@user.local',
        password: '123456',
        phone: '+919876543210',
        age: 30,
        gender: 'male',
        address: {
          street: '123 Main St',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        }
      },
      {
        name: 'Jane Smith',
        username: 'janesmith',
        email: 'jane@user.local',
        password: '123456',
        phone: '+919876543211',
        age: 28,
        gender: 'female',
        address: {
          street: '456 Oak Ave',
          city: 'Delhi',
          state: 'Delhi',
          pincode: '110001'
        }
      },
      {
        name: 'Rahul Kumar',
        username: 'rahulk',
        email: 'rahul@user.local',
        password: '123456',
        phone: '+919876543212',
        age: 35,
        gender: 'male',
        address: {
          street: '789 Park Road',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001'
        }
      }
    ]);

    console.log('✅ Created sample users');

    // Create sample admins
    const admins = await Admin.create([
      {
        corporationName: 'Mumbai Municipal Corporation',
        location: 'Mumbai, Maharashtra',
        headName: 'Rajesh Sharma',
        headAadhar: '123456789012',
        workers: {
          sanitation: 100,
          water: 50,
          roads: 75
        },
        email: 'mumbai@admin.local',
        password: '123456',
        phone: '+919876543220',
        coverageArea: {
          type: 'Polygon',
          coordinates: [[[72.8, 18.9], [72.9, 18.9], [72.9, 19.0], [72.8, 19.0], [72.8, 18.9]]]
        }
      },
      {
        corporationName: 'Delhi Municipal Corporation',
        location: 'Delhi',
        headName: 'Priya Patel',
        headAadhar: '123456789013',
        workers: {
          sanitation: 150,
          water: 80,
          roads: 120
        },
        email: 'delhi@admin.local',
        password: '123456',
        phone: '+919876543221',
        coverageArea: {
          type: 'Polygon',
          coordinates: [[[77.0, 28.4], [77.4, 28.4], [77.4, 28.8], [77.0, 28.8], [77.0, 28.4]]]
        }
      },
      {
        corporationName: 'Bangalore City Corporation',
        location: 'Bangalore, Karnataka',
        headName: 'Suresh Reddy',
        headAadhar: '123456789014',
        workers: {
          sanitation: 80,
          water: 60,
          roads: 90
        },
        email: 'bangalore@admin.local',
        password: '123456',
        phone: '+919876543222',
        coverageArea: {
          type: 'Polygon',
          coordinates: [[[77.5, 12.8], [77.8, 12.8], [77.8, 13.1], [77.5, 13.1], [77.5, 12.8]]]
        }
      }
    ]);

    console.log('✅ Created sample admins');

    // Create sample issues
    const sampleIssues = [
      {
        title: 'Bridge about to collapse',
        description: 'The old bridge near the market is showing signs of structural damage and needs immediate attention.',
        category: 'Infrastructure',
        priority: 'High',
        address: 'Market Bridge, Colaba, Mumbai',
        location: { type: 'Point', coordinates: [72.8321, 18.9074] },
        reportedBy: users[0]._id,
        status: 'Pending'
      },
      {
        title: 'Manhole open on main road',
        description: 'An open manhole on the main road is causing traffic issues and safety concerns.',
        category: 'Repairs',
        priority: 'High',
        address: 'MG Road, Fort, Mumbai',
        location: { type: 'Point', coordinates: [72.8347, 18.9401] },
        reportedBy: users[1]._id,
        assignedTo: admins[0]._id,
        status: 'In Progress'
      },
      {
        title: 'Water leakage in residential area',
        description: 'Continuous water leakage from the main pipeline causing wastage and road damage.',
        category: 'Water Supply',
        priority: 'Medium',
        address: 'Linking Road, Bandra West, Mumbai',
        location: { type: 'Point', coordinates: [72.8292, 19.0544] },
        reportedBy: users[2]._id,
        status: 'Pending'
      },
      {
        title: 'Street lights not working',
        description: 'Multiple street lights in the area have been non-functional for over a week.',
        category: 'Electricity',
        priority: 'Medium',
        address: 'Connaught Place, New Delhi',
        location: { type: 'Point', coordinates: [77.2167, 28.6289] },
        reportedBy: users[0]._id,
        assignedTo: admins[1]._id,
        status: 'Under Review'
      },
      {
        title: 'Garbage not collected for days',
        description: 'Garbage collection has been irregular, leading to unhygienic conditions.',
        category: 'Cleaning',
        priority: 'Normal',
        address: 'Karol Bagh Market, New Delhi',
        location: { type: 'Point', coordinates: [77.1909, 28.6519] },
        reportedBy: users[1]._id,
        status: 'Pending'
      },
      {
        title: 'Large pothole causing accidents',
        description: 'A large pothole on the main road has caused multiple vehicle damages.',
        category: 'Roads',
        priority: 'High',
        address: 'MG Road, Bangalore',
        location: { type: 'Point', coordinates: [77.6033, 12.9716] },
        reportedBy: users[2]._id,
        assignedTo: admins[2]._id,
        status: 'Resolved'
      },
      {
        title: 'Broken park bench',
        description: 'The park bench is broken and needs repair or replacement.',
        category: 'Parks & Recreation',
        priority: 'Low',
        address: 'Cubbon Park, Bangalore',
        location: { type: 'Point', coordinates: [77.5946, 12.9716] },
        reportedBy: users[0]._id,
        status: 'Pending'
      }
    ];

    const issues = await Issue.create(sampleIssues);

    // Add some upvotes to issues
    issues[0].upvotes = [{ user: users[1]._id }, { user: users[2]._id }];
    issues[1].upvotes = [{ user: users[0]._id }, { user: users[2]._id }];
    issues[3].upvotes = [{ user: users[1]._id }];

    // Add some comments
    issues[0].comments = [
      { user: users[1]._id, text: 'This is really dangerous, needs immediate attention!' },
      { admin: admins[0]._id, text: 'We have noted this issue and will send our team for inspection.' }
    ];

    issues[1].comments = [
      { user: users[0]._id, text: 'I saw workers working on this yesterday.' },
      { admin: admins[0]._id, text: 'Work is in progress, should be completed by tomorrow.' }
    ];

    // Save updated issues
    for (let issue of issues) {
      await issue.save();
    }

    console.log('✅ Created sample issues with interactions');

    // Update user's reported issues
    await User.findByIdAndUpdate(users[0]._id, {
      issuesReported: [issues[0]._id, issues[3]._id, issues[6]._id]
    });
    await User.findByIdAndUpdate(users[1]._id, {
      issuesReported: [issues[1]._id, issues[4]._id]
    });
    await User.findByIdAndUpdate(users[2]._id, {
      issuesReported: [issues[2]._id, issues[5]._id]
    });

    // Update admin's managed issues
    await Admin.findByIdAndUpdate(admins[0]._id, {
      issuesManaged: [issues[1]._id]
    });
    await Admin.findByIdAndUpdate(admins[1]._id, {
      issuesManaged: [issues[3]._id]
    });
    await Admin.findByIdAndUpdate(admins[2]._id, {
      issuesManaged: [issues[5]._id]
    });

    console.log('✅ Updated relationships');
    console.log('🌱 Database seeded successfully!');

    console.log('\n📋 Sample Login Credentials:');
    console.log('👤 Users:');
    console.log('  Email: john@user.local, Password: 123456');
    console.log('  Email: jane@user.local, Password: 123456');
    console.log('  Email: rahul@user.local, Password: 123456');
    console.log('👨‍💼 Admins:');
    console.log('  Email: mumbai@admin.local, Password: 123456');
    console.log('  Email: delhi@admin.local, Password: 123456');
    console.log('  Email: bangalore@admin.local, Password: 123456');

    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();