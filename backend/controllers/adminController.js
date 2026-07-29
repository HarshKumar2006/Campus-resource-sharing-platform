const Resource = require('../models/Resource');
const User = require('../models/User');

exports.getPendingResources = async (req, res) => {
  try {
    const resources = await Resource.find({ status: 'pending' })
      .populate('author', 'name email department')
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateResourceStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'approved' or 'rejected'
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAdminStats = async (req, res) => {
  try {
    const totalResources = await Resource.countDocuments();
    const pendingCount = await Resource.countDocuments({ status: 'pending' });
    const approvedCount = await Resource.countDocuments({ status: 'approved' });
    const totalUsers = await User.countDocuments();
    res.json({ totalResources, pendingCount, approvedCount, totalUsers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
