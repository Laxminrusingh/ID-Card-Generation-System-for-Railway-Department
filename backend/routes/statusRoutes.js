const express = require('express');
const router = express.Router();
const { 
  getGazStatus, 
  getNgStatus, 
  adminUpdateGazettedStatus, 
  adminUpdateNonGazettedStatus 
} = require('../controllers/statuscontroller');

// Public routes (for users to check status)
router.post('/gazetted', getGazStatus);
router.post('/nongazetted', getNgStatus);

// Admin-only routes (for status updates)
router.put('/admin/gazetted', adminUpdateGazettedStatus);
router.put('/admin/nongazetted', adminUpdateNonGazettedStatus);

module.exports = router;
