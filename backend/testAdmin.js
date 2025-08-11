const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const testAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admins exist
    const adminCount = await Admin.countDocuments();
    console.log(`📊 Total admins in database: ${adminCount}`);

    if (adminCount === 0) {
      console.log('❌ No admin accounts found!');
      console.log('💡 Run: npm run setup-admins');
      return;
    }

    // List all admins
    const admins = await Admin.find({}, { password: 0 });
    console.log('\n📋 Admin accounts found:');
    admins.forEach(admin => {
      console.log(`- ${admin.adminId}: ${admin.name} (${admin.email})`);
    });

    // Test login with ADMIN001
    console.log('\n🔐 Testing login with ADMIN001...');
    const testAdmin = await Admin.findOne({ adminId: 'ADMIN001' });
    
    if (!testAdmin) {
      console.log('❌ ADMIN001 not found!');
      return;
    }

    console.log('✅ ADMIN001 found in database');
    console.log(`📧 Email: ${testAdmin.email}`);
    console.log(`👤 Name: ${testAdmin.name}`);
    console.log(`🔒 Is Active: ${testAdmin.isActive}`);

    // Test password
    const testPassword = 'Laxmi@123';
    const isMatch = await bcrypt.compare(testPassword, testAdmin.password);
    console.log(`🔑 Password test: ${isMatch ? '✅ Correct' : '❌ Wrong'}`);

    if (!isMatch) {
      console.log('❌ Password does not match!');
      console.log('💡 The password in database is different from "Laxmi@123"');
      console.log('💡 Run: npm run setup-admins to recreate admins');
    } else {
      console.log('✅ Login should work!');
    }

  } catch (error) {
    console.error('❌ Test error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
};

testAdmin(); 