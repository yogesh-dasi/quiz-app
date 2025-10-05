const { StatusCodes } = require('http-status-codes');
const { quizService } = require('../services');
const {
  response: { successResponse },
} = require('../utils');

exports.createQuiz = async (req, res) => {
  const quiz = await quizService.createQuiz(req.body);
  return successResponse(res, quiz, 'Quiz created successfully', StatusCodes.CREATED);
};

exports.getQuizzes = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const quizzes = await quizService.getQuizzes(Number(page), Number(limit));
  return successResponse(res, quizzes, 'Quizzes fetched successfully', StatusCodes.OK);
};

exports.getQuizById = async (req, res) => {
  const quiz = await quizService.getQuizById(req.params.id);
  return successResponse(res, quiz, 'Quiz fetched successfully', StatusCodes.OK);
};

exports.updateQuizById = async (req, res) => {
  const quiz = await quizService.updateQuizById(req.params.id, req.body);
  return successResponse(res, quiz, 'Quiz updated successfully', StatusCodes.OK);
};

exports.deleteQuizById = async (req, res) => {
  await quizService.deleteQuizById(req.params.id);
  return successResponse(res, null, 'Quiz deleted successfully', StatusCodes.NO_CONTENT);
};
