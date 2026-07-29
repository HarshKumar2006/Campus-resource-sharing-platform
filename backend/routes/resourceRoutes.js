const express = require('express');
const router = express.Router();
const { getResources, createResource, voteResource, getResourceById } = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getResources)
  .post(protect, createResource);

router.route('/:id')
  .get(getResourceById);

router.post('/:id/vote', protect, voteResource);

module.exports = router;
