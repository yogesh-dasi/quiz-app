const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 200,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  totalQuestions: {
    type: Number,
    default: 0,
  },
  estimatedDuration: {
    type: Number,
    default: 10,
  },
});

module.exports = mongoose.model('Quiz', quizSchema);
