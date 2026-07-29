const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ['Notes', 'PYQ', 'Lab Manual', 'Reference Book', 'Video Lecture', 'Project Report'],
    required: true
  },
  subject: { type: String, required: true, index: true },
  semester: { type: Number, required: true },
  resourceLink: { type: String, required: true },
  tags: [{ type: String, lowercase: true, trim: true }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  netScore: { type: Number, default: 0 },
  algorithmicScore: { type: Number, default: 0 },
  views: { type: Number, default: 0 }
}, { timestamps: true });

resourceSchema.index({ title: 'text', description: 'text', subject: 'text', tags: 'text' });

module.exports = mongoose.model('Resource', resourceSchema);
