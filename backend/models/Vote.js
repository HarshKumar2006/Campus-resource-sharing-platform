const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
  value: { type: Number, enum: [1, -1], required: true } // 1 for upvote, -1 for downvote
}, { timestamps: true });

voteSchema.index({ user: 1, resource: 1 }, { unique: true });

module.exports = mongoose.model('Vote', voteSchema);
