const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 200
  },
  content: {
    type: String,
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 50000
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: 30
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  }
}, {
  timestamps: true
});

// Add compound indexes
ArticleSchema.index({ userId: 1, createdAt: -1 });
ArticleSchema.index({ userId: 1, status: 1 });
ArticleSchema.index({ tags: 1 });

module.exports = mongoose.model('Article', ArticleSchema);
