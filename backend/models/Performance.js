const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  date: { 
    type: Date, 
    default: Date.now,
    index: true 
  },
  analysis: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 5000
  },
  feedback: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 2000
  },
  suggestions: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 2000
  }
}, {
  timestamps: true
});

// Add compound index for userId and date
performanceSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('Performance', performanceSchema);
