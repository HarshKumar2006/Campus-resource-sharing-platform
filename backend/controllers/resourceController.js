const Resource = require('../models/Resource');
const Vote = require('../models/Vote');
const { calculateAlgorithmicScore } = require('../utils/rankingAlgorithm');

exports.getResources = async (req, res) => {
  try {
    const { search, tag, semester, subject, sort = 'algorithmicScore' } = req.query;
    let query = { status: 'approved' };

    if (search) {
      query.$text = { $search: search };
    }
    if (tag) {
      query.tags = { $in: [tag.toLowerCase()] };
    }
    if (semester) {
      query.semester = Number(semester);
    }
    if (subject) {
      query.subject = new RegExp(subject, 'i');
    }

    const sortOptions = {};
    sortOptions[sort] = -1;

    const resources = await Resource.find(query)
      .populate('author', 'name department')
      .sort(sortOptions)
      .limit(50);

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createResource = async (req, res) => {
  try {
    const { title, description, category, subject, semester, resourceLink, tags } = req.body;
    const tagArray = tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim().toLowerCase())) : [];
    
    // Moderators and Admins get auto-approved status
    const initialStatus = ['admin', 'moderator'].includes(req.user.role) ? 'approved' : 'pending';

    const resource = await Resource.create({
      title,
      description,
      category,
      subject,
      semester,
      resourceLink,
      tags: tagArray,
      author: req.user._id,
      status: initialStatus
    });

    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.voteResource = async (req, res) => {
  try {
    const { id } = req.params;
    const { value } = req.body; // 1 for upvote, -1 for downvote

    const resource = await Resource.findById(id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });

    let existingVote = await Vote.findOne({ user: req.user._id, resource: id });

    if (existingVote) {
      if (existingVote.value === value) {
        // Undo vote
        if (value === 1) resource.upvotes = Math.max(0, resource.upvotes - 1);
        else resource.downvotes = Math.max(0, resource.downvotes - 1);
        await Vote.deleteOne({ _id: existingVote._id });
      } else {
        // Switch vote
        if (value === 1) {
          resource.upvotes += 1;
          resource.downvotes = Math.max(0, resource.downvotes - 1);
        } else {
          resource.downvotes += 1;
          resource.upvotes = Math.max(0, resource.upvotes - 1);
        }
        existingVote.value = value;
        await existingVote.save();
      }
    } else {
      // New vote
      if (value === 1) resource.upvotes += 1;
      else resource.downvotes += 1;
      await Vote.create({ user: req.user._id, resource: id, value });
    }

    resource.netScore = resource.upvotes - resource.downvotes;
    resource.algorithmicScore = calculateAlgorithmicScore(resource.upvotes, resource.downvotes, resource.createdAt);
    await resource.save();

    res.json({ upvotes: resource.upvotes, downvotes: resource.downvotes, netScore: resource.netScore });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('author', 'name department semester');
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    
    resource.views += 1;
    await resource.save();
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
