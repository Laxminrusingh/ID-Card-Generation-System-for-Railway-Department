const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

// Admin login
exports.adminLogin = async (req, res) => {
  const { adminId, password } = req.body;
  
  try {
    // Find admin by adminId
    const admin = await Admin.findOne({ adminId, isActive: true });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid admin ID or password' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid admin ID or password' });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    res.status(200).json({ 
      message: 'Admin login successful', 
      admin: { 
        adminId: admin.adminId, 
        name: admin.name, 
        email: admin.email 
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create admin (only for initial setup - should be removed in production)
exports.createAdmin = async (req, res) => {
  const { adminId, password, name, email } = req.body;
  
  try {
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ adminId });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin ID already exists' });
    }

    // Check if we already have 3 admins
    const adminCount = await Admin.countDocuments();
    if (adminCount >= 3) {
      return res.status(400).json({ message: 'Maximum 3 admins allowed' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const admin = new Admin({ 
      adminId, 
      password: hashedPassword, 
      name, 
      email 
    });
    
    await admin.save();
    
    res.status(201).json({ 
      message: 'Admin created successfully', 
      admin: { adminId: admin.adminId, name: admin.name }
    });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all admins (for admin management)
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({}, { password: 0 }); // Exclude password
    res.status(200).json({ admins });
  } catch (error) {
    console.error('Get admins error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Change admin password
exports.changePassword = async (req, res) => {
  const { adminId, currentPassword, newPassword } = req.body;
  
  try {
    const admin = await Admin.findOne({ adminId, isActive: true });
    if (!admin) {
      return res.status(400).json({ message: 'Admin not found' });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    admin.password = hashedNewPassword;
    await admin.save();

    res.status(200).json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
}; 