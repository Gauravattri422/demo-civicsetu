import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import selectedAdmins from './selectedDemoAdmins.js';
import dotenv from 'dotenv';

dotenv.config();

const seedAdmins = async () => {
  try {
    console.log('🏢 Starting admin seeding...');

    // Clear existing admins
    console.log('🗑️ Clearing existing admins...');
    await Admin.deleteMany({});

    // Insert selected admins
    const createdAdmins = await Admin.insertMany(selectedAdmins);
    console.log(`✅ Successfully seeded ${createdAdmins.length} admins`);

    // Display summary
    console.log('\n📊 Admin Distribution:');
    const locationStats = {};
    createdAdmins.forEach(admin => {
      locationStats[admin.location] = (locationStats[admin.location] || 0) + 1;
    });

    Object.entries(locationStats).forEach(([location, count]) => {
      console.log(`  ${location}: ${count} admin(s)`);
    });

    console.log('\n🌟 Sample Admins:');
    createdAdmins.slice(0, 3).forEach(admin => {
      console.log(`  • ${admin.corporationName} (${admin.location}) - ${admin.headName}`);
    });

  } catch (error) {
    console.error('❌ Error seeding admins:', error);
    throw error;
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log('Connected to database');
      return seedAdmins();
    })
    .then(() => {
      console.log('Admin seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Error:', error);
      process.exit(1);
    });
}

export default seedAdmins;