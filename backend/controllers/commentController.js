const Comment = require('../models/Comment');

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ resource: req.params.resourceId })
      .populate('user', 'name role')
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text, parentComment } = req.body;
    const comment = await Comment.create({
      resource: req.params.resourceId,
      user: req.user._id,
      text,
      parentComment: parentComment || null
    });
    const populated = await Comment.findById(comment._id).populate('user', 'name role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
