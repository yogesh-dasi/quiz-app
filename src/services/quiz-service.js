const { Quiz } = require('../models');
const { StatusCodes } = require('http-status-codes');

exports.createQuiz = async (data) => {
  const quiz = new Quiz(data);
  return await quiz.save();
};

exports.getQuizzes = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const quizzes = await Quiz.find().sort({ createdAt: -1 }).skip(skip).limit(limit);

  const total = await Quiz.countDocuments();

  return {
    quizzes,
    total,
    page,
    limit,
  };
};

exports.getQuizById = async (id) => {
  const quiz = await Quiz.findById(id);
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = StatusCodes.NOT_FOUND;
    throw error;
  }
  return quiz;
};

exports.updateQuizById = async (id, data) => {
  const quiz = await Quiz.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = StatusCodes.NOT_FOUND;
    throw error;
  }
  return quiz;
};

exports.deleteQuizById = async (id) => {
  const quiz = await Quiz.findByIdAndDelete(id);
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = StatusCodes.NOT_FOUND;
    throw error;
  }
  return quiz;
};
