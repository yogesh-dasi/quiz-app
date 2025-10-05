const { StatusCodes } = require('http-status-codes');
const { questionService } = require('../services');
const {
  response: { successResponse },
} = require('../utils');

exports.createQuestion = async (req, res) => {
  const { quizId } = req.params;
  const question = await questionService.createQuestion(quizId, req.body);
  return successResponse(res, question, 'Question created successfully', StatusCodes.CREATED);
};

exports.getQuestionsByQuizId = async (req, res) => {
  const { quizId } = req.params;
  const { page = 1, limit = 10 } = req.query;
  const questions = await questionService.getQuestionsByQuizId(quizId, Number(page), Number(limit));
  return successResponse(res, questions, 'Questions fetched successfully', StatusCodes.OK);
};

exports.updateQuestionById = async (req, res) => {
  const { quizId, questionId } = req.params;
  const question = await questionService.updateQuestionById(quizId, questionId, req.body);
  return successResponse(res, question, 'Question updated successfully', StatusCodes.OK);
};

exports.deleteQuestionById = async (req, res) => {
  const { quizId, questionId } = req.params;
  await questionService.deleteQuestionById(quizId, questionId);
  return successResponse(res, null, 'Question deleted successfully', StatusCodes.NO_CONTENT);
};

exports.reorderQuestions = async (req, res) => {
  const { quizId } = req.params;
  const { questionsOrder } = req.body;
  const questions = await questionService.reorderQuestions(quizId, questionsOrder);
  return successResponse(res, questions, 'Questions reordered successfully', StatusCodes.OK);
};
