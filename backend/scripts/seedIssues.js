import mongoose from 'mongoose';
import Issue from '../models/Issue.js';
import User from '../models/User.js';
import selectedIssues from './selectedDemoIssues.js';
import selectedUsers from './selectedDemoUsers.js';

// Map usernames to user IDs for proper attribution
const createUserMap = async () => {
  const userMap = {};

  for (const userData of selectedUsers) {
    const user = await User.findOne({ username: userData.username });
    if (user) {
      userMap[userData.username] = user._id;
    }
  }

  return userMap;
};

// Transform selected issues to match Issue model schema
const transformIssueForDB = (issueData, userMap) => {
  const reportedByUserId = userMap[issueData.reportedByUsername];

  if (!reportedByUserId) {
    console.warn(`User not found for username: ${issueData.reportedByUsername}`);
    return null;
  }

  // Map category names to match schema enum values
  const categoryMap = {
    'Streetlight': 'Infrastructure',
    'Waste': 'Cleaning',
    'Road': 'Roads',
    'Water': 'Water Supply',
    'Electricity': 'Electricity',
    'Transport': 'Public Transport',
    'Park': 'Parks & Recreation',
    'Other': 'Other'
  };

  return {
    title: issueData.title,
    description: issueData.description,
    category: categoryMap[issueData.category] || issueData.category,
    priority: issueData.priority || 'Normal',
    status: issueData.status || 'Pending',
    location: {
      type: 'Point',
      coordinates: issueData.coordinates
    },
    address: issueData.address,
    images: issueData.images || [],
    reportedBy: reportedByUserId,
    upvotes: generateRandomUpvotes(userMap, Math.floor(Math.random() * 15) + 1), // 1-15 random upvotes
    comments: generateRandomComments(userMap, Math.floor(Math.random() * 8) + 1), // 1-8 random comments
    tags: issueData.tags || [],
    isPublic: true,
    urgencyScore: issueData.urgencyScore || 50,
    views: Math.floor(Math.random() * 500) + 10, // 10-500 random views
    sharesCount: Math.floor(Math.random() * 25), // 0-25 random shares
    // Add some random timestamps to make issues feel organic
    createdAt: generateRandomDate(90), // Within last 90 days
    updatedAt: new Date()
  };
};

// Generate random upvotes from different users
const generateRandomUpvotes = (userMap, count) => {
  const userIds = Object.values(userMap);
  const upvotes = [];
  const usedUsers = new Set();

  for (let i = 0; i < count && usedUsers.size < userIds.length; i++) {
    let randomUserId;
    do {
      randomUserId = userIds[Math.floor(Math.random() * userIds.length)];
    } while (usedUsers.has(randomUserId.toString()));

    usedUsers.add(randomUserId.toString());
    upvotes.push({
      user: randomUserId,
      createdAt: generateRandomDate(30) // Within last 30 days
    });
  }

  return upvotes;
};

// Generate random comments from different users
const generateRandomComments = (userMap, count) => {
  const userIds = Object.values(userMap);
  const comments = [];

  const commentTemplates = [
    "This is a serious issue that needs immediate attention.",
    "I've noticed this problem too in my area. Thanks for reporting!",
    "Has there been any update on this issue?",
    "This affects many residents. Hope it gets resolved soon.",
    "I can confirm this issue exists. It's quite problematic.",
    "When will the authorities take action on this?",
    "Similar issue in my neighborhood. Very concerning.",
    "This needs to be prioritized for public safety.",
    "I've also reported this to local authorities.",
    "Thanks for bringing this to everyone's attention.",
    "This issue is getting worse day by day.",
    "Hope the municipal corporation responds quickly.",
    "This affects daily commute for many people.",
    "Children's safety is at risk due to this issue.",
    "Emergency action is needed here."
  ];

  for (let i = 0; i < count; i++) {
    const randomUserId = userIds[Math.floor(Math.random() * userIds.length)];
    const randomComment = commentTemplates[Math.floor(Math.random() * commentTemplates.length)];

    comments.push({
      user: randomUserId,
      text: randomComment,
      createdAt: generateRandomDate(20) // Within last 20 days
    });
  }

  return comments;
};

// Generate random date within specified days
const generateRandomDate = (daysBack) => {
  const now = new Date();
  const randomDaysBack = Math.floor(Math.random() * daysBack);
  const randomHours = Math.floor(Math.random() * 24);
  const randomMinutes = Math.floor(Math.random() * 60);

  return new Date(now.getTime() - (randomDaysBack * 24 * 60 * 60 * 1000) - (randomHours * 60 * 60 * 1000) - (randomMinutes * 60 * 1000));
};

const seedIssues = async () => {
  try {
    console.log('🌱 Starting issue seeding process...');

    // Clear existing issues
    console.log('🗑️ Clearing existing issues...');
    await Issue.deleteMany({});

    // Create user mapping
    console.log('👥 Creating user mapping...');
    const userMap = await createUserMap();
    console.log(`📋 Found ${Object.keys(userMap).length} users for attribution`);

    // Transform and create issues
    console.log('🔄 Transforming and creating issues...');
    const issuesForDB = [];

    for (const issueData of selectedIssues) {
      const transformedIssue = transformIssueForDB(issueData, userMap);
      if (transformedIssue) {
        issuesForDB.push(transformedIssue);
      }
    }

    console.log(`📝 Created ${issuesForDB.length} issues for seeding`);

    // Bulk insert issues
    const createdIssues = await Issue.insertMany(issuesForDB);
    console.log(`✅ Successfully seeded ${createdIssues.length} issues`);

    // Display category distribution
    const categoryStats = {};
    createdIssues.forEach(issue => {
      categoryStats[issue.category] = (categoryStats[issue.category] || 0) + 1;
    });

    console.log('\n📊 Issue Distribution by Category:');
    Object.entries(categoryStats).forEach(([category, count]) => {
      console.log(`  ${category}: ${count} issues`);
    });

    // Display priority distribution
    const priorityStats = {};
    createdIssues.forEach(issue => {
      priorityStats[issue.priority] = (priorityStats[issue.priority] || 0) + 1;
    });

    console.log('\n🚨 Issue Distribution by Priority:');
    Object.entries(priorityStats).forEach(([priority, count]) => {
      console.log(`  ${priority}: ${count} issues`);
    });

    // Display status distribution
    const statusStats = {};
    createdIssues.forEach(issue => {
      statusStats[issue.status] = (statusStats[issue.status] || 0) + 1;
    });

    console.log('\n📈 Issue Distribution by Status:');
    Object.entries(statusStats).forEach(([status, count]) => {
      console.log(`  ${status}: ${count} issues`);
    });

    // Display user activity for CivicHero leaderboard
    console.log('\n🏆 User Activity Summary (for CivicHero leaderboard):');
    const userActivityMap = {};

    createdIssues.forEach(issue => {
      const userId = issue.reportedBy.toString();
      userActivityMap[userId] = (userActivityMap[userId] || 0) + 1;
    });

    // Find usernames for activity display
    const userActivity = [];
    for (const [userId, count] of Object.entries(userActivityMap)) {
      const user = await User.findById(userId).select('name username');
      if (user) {
        userActivity.push({
          name: user.name,
          username: user.username,
          issuesReported: count
        });
      }
    }

    // Sort by issues reported (desc) and display top 10
    userActivity.sort((a, b) => b.issuesReported - a.issuesReported);
    console.log('\nTop 10 Most Active Users:');
    userActivity.slice(0, 10).forEach((user, index) => {
      console.log(`  ${index + 1}. ${user.name} (@${user.username}): ${user.issuesReported} issues reported`);
    });

    console.log('\n🎉 Issue seeding completed successfully!');
    console.log('\n💡 Demo data is now ready for CivicHero leaderboard and full app functionality.');

  } catch (error) {
    console.error('❌ Error seeding issues:', error);
    throw error;
  }
};

export default seedIssues;