import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.model.js';

dotenv.config();

const makeUserAdmin = async (email) => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/turf-booking');
    console.log('Connected to MongoDB');

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      console.error(`❌ User with email "${email}" not found.`);
      console.log('\nAvailable users:');
      const allUsers = await User.find({}, 'email name role');
      allUsers.forEach((u) => {
        console.log(`  - ${u.email} (${u.name}) - Role: ${u.role}`);
      });
      process.exit(1);
    }

    // Update user role to admin
    user.role = 'admin';
    await user.save();

    console.log(`✅ Successfully updated user "${user.name}" (${user.email}) to admin role.`);
    console.log(`\nYou can now login with:`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Password: [your registered password]`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

// Get email from command line argument
const email = process.argv[2];

if (!email) {
  console.error('❌ Please provide an email address.');
  console.log('\nUsage: node scripts/createAdmin.js <email>');
  console.log('Example: node scripts/createAdmin.js admin@example.com');
  process.exit(1);
}

makeUserAdmin(email);

