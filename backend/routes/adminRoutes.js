const express = require('express');
const router = express.Router();
const { getPendingResources, updateResourceStatus, getAdminStats } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/rbacMiddleware');

router.use(protect, authorizeRoles('admin', 'moderator'));

router.get('/pending', getPendingResources);
router.patch('/resources/:id/status', updateResourceStatus);
router.get('/stats', getAdminStats);

module.exports = router;
