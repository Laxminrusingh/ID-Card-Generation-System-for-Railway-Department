const express = require('express');
const router = express.Router();
const { adminLogin, createAdmin, getAllAdmins, changePassword } = require('../controllers/adminController');

// Admin authentication routes
router.post('/login', adminLogin);
router.post('/create', createAdmin); // For initial setup only
router.get('/all', getAllAdmins);
router.put('/change-password', changePassword);

module.exports = router; 