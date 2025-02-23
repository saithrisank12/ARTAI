const mongoose = require('mongoose');

const PhotoSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  imageUrl: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: props => `${props.value} is not a valid URL!`
    }
  },
  caption: {
    type: String,
    trim: true,
    maxlength: 500
  },
  metadata: {
    width: Number,
    height: Number,
    format: String,
    size: Number
  }
}, {
  timestamps: true
});

// Add compound index for userId and createdAt
PhotoSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Photo', PhotoSchema);
