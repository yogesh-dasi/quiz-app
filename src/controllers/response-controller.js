const { StatusCodes } = require('http-status-codes');
const { responseService } = require('../services');
const {
  response: { successResponse },
} = require('../utils');

exports.submitQuizResponse = async (req, res) => {
  const { quizId } = req.params;
  const { answers, timeTaken } = req.body;
  const { _id: userId, name: userName } = req.user;

  const response = await responseService.submitQuizResponse(
    quizId,
    userId.toString(),
    userName,
    answers,
    timeTaken
  );

  return successResponse(res, response, 'Quiz submitted successfully', StatusCodes.CREATED);
};
