const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    isCorrect: {
      type: Boolean,
      default: false,
    },
  },
  { _id: true }
);

const questionSchema = new mongoose.Schema({
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true,
    index: true,
  },
  questionText: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 500,
  },
  questionType: {
    type: String,
    enum: ['multiple-choice', 'true-false', 'multi-select'],
    default: 'multiple-choice',
  },
  options: {
    type: [optionSchema],
    validate: {
      validator: function (options) {
        if (this.questionType === 'true-false') {
          return options.length === 2;
        }
        return options.length >= 2 && options.length <= 6;
      },
      message: 'Options must be between 2 and 6 for multiple-choice, exactly 2 for true-false',
    },
  },
  points: {
    type: Number,
    default: 1,
    min: 1,
  },
  order: {
    type: Number,
    default: 0,
  },
  explanation: {
    type: String,
    trim: true,
    maxlength: 500,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

questionSchema.index({ quizId: 1, order: 1 });

questionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Question', questionSchema);
