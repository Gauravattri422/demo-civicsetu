import mongoose from 'mongoose';
import User from '../models/User.js';
import selectedUsers from './selectedDemoUsers.js';
import dotenv from 'dotenv';

dotenv.config();

const seedUsers = async () => {
  try {
    console.log('👥 Starting user seeding...');

    // Clear existing users
    console.log('🗑️ Clearing existing users...');
    await User.deleteMany({});

    // Insert selected users
    const createdUsers = await User.insertMany(selectedUsers);
    console.log(`✅ Successfully seeded ${createdUsers.length} users`);

    // Display summary statistics
    console.log('\n📊 User Statistics:');

    // Age distribution
    const ageGroups = {
      'Teen (13-19)': createdUsers.filter(u => u.age >= 13 && u.age <= 19).length,
      'Young Adult (20-29)': createdUsers.filter(u => u.age >= 20 && u.age <= 29).length,
      'Adult (30-39)': createdUsers.filter(u => u.age >= 30 && u.age <= 39).length,
      'Middle-aged (40+)': createdUsers.filter(u => u.age >= 40).length
    };

    console.log('  Age Distribution:');
    Object.entries(ageGroups).forEach(([group, count]) => {
      console.log(`    ${group}: ${count} users`);
    });

    // Gender distribution
    const genderCount = {
      'Male': createdUsers.filter(u => u.gender === 'male').length,
      'Female': createdUsers.filter(u => u.gender === 'female').length,
      'Other': createdUsers.filter(u => u.gender === 'other').length
    };

    console.log('  Gender Distribution:');
    Object.entries(genderCount).forEach(([gender, count]) => {
      console.log(`    ${gender}: ${count} users`);
    });

    // State distribution
    const stateStats = {};
    createdUsers.forEach(user => {
      stateStats[user.address.state] = (stateStats[user.address.state] || 0) + 1;
    });

    console.log('  Geographic Distribution:');
    Object.entries(stateStats).forEach(([state, count]) => {
      console.log(`    ${state}: ${count} user(s)`);
    });

    // Reputation range
    const avgReputation = createdUsers.reduce((sum, user) => sum + user.reputation, 0) / createdUsers.length;
    console.log(`  Average Reputation: ${avgReputation.toFixed(1)} points`);

    console.log('\n🌟 Sample Users:');
    createdUsers.slice(0, 5).forEach(user => {
      console.log(`  • ${user.name} (${user.address.city}) - Rep: ${user.reputation}`);
    });

  } catch (error) {
    console.error('❌ Error seeding users:', error);
    throw error;
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log('Connected to database');
      return seedUsers();
    })
    .then(() => {
      console.log('User seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Error:', error);
      process.exit(1);
    });
}

export default seedUsers;