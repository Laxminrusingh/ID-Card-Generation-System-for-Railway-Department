const Admin = require('../models/Admin');

const adminAuth = async (req, res, next) => {
  try {
    const { adminId, password } = req.body;
    
    if (!adminId || !password) {
      return res.status(401).json({ message: 'Admin ID and password required' });
    }

    // Find admin by adminId
    const admin = await Admin.findOne({ adminId, isActive: true });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    // Check password
    const bcrypt = require('bcryptjs');
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    // Add admin info to request
    req.admin = {
      adminId: admin.adminId,
      name: admin.name,
      email: admin.email
    };

    next();
  } catch (error) {
    console.error('Admin auth error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = adminAuth; 