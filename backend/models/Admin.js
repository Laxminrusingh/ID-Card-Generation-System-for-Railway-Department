const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  adminId: { 
    type: String, 
    required: true, 
    unique: true,
    validate: {
      validator: function(v) {
        return /^ADMIN\d{3}$/.test(v); // Format: ADMIN001, ADMIN002, ADMIN003
      },
      message: 'Admin ID must be in format ADMIN001, ADMIN002, or ADMIN003'
    }
  },
  password: { type: String, required: true }, // Will be hashed
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admin', adminSchema); 