const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const setupAdmins = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Check if admins already exist
    const existingAdmins = await Admin.countDocuments();
    if (existingAdmins > 0) {
      console.log('Admins already exist. Skipping setup.');
      process.exit(0);
    }

    // Create 3 admin accounts with the same password
    const adminData = [
      {
        adminId: 'ADMIN001',
        password: 'Laxmi@123',
        name: 'Admin One',
        email: 'admin1@railways.gov.in'
      },
      {
        adminId: 'ADMIN002', 
        password: 'Laxmi@123',
        name: 'Admin Two',
        email: 'admin2@railways.gov.in'
      },
      {
        adminId: 'ADMIN003',
        password: 'Laxmi@123', 
        name: 'Admin Three',
        email: 'admin3@railways.gov.in'
      }
    ];

    for (const admin of adminData) {
      const hashedPassword = await bcrypt.hash(admin.password, 10);
      const newAdmin = new Admin({
        ...admin,
        password: hashedPassword
      });
      await newAdmin.save();
      console.log(`Created admin: ${admin.adminId} - ${admin.name}`);
    }

    console.log('\n✅ All admin accounts created successfully!');
    console.log('\n📋 Admin Login Details:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('ADMIN001 - Password: Laxmi@123');
    console.log('ADMIN002 - Password: Laxmi@123'); 
    console.log('ADMIN003 - Password: Laxmi@123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🔒 All 3 admin accounts use the same password: Laxmi@123');
    console.log('⚠️  IMPORTANT: Please change these passwords after first login!');

  } catch (error) {
    console.error('Setup error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

setupAdmins(); 