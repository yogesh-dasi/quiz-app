const { Response, Quiz, Question } = require('../models');
const { StatusCodes } = require('http-status-codes');

exports.submitQuizResponse = async (quizId, userId, userName, answers, timeTaken) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = StatusCodes.NOT_FOUND;
    throw error;
  }

  if (!quiz.isActive) {
    const error = new Error('Quiz is not active');
    error.statusCode = StatusCodes.BAD_REQUEST;
    throw error;
  }

  const existingResponse = await Response.findOne({ quizId, userId });
  if (existingResponse) {
    const error = new Error('You have already submitted this quiz');
    error.statusCode = StatusCodes.BAD_REQUEST;
    throw error;
  }

  const questionIds = answers.map((a) => a.questionId);
  const questions = await Question.find({
    _id: { $in: questionIds },
    quizId,
  });

  if (questions.length !== answers.length) {
    const error = new Error('Invalid questions provided');
    error.statusCode = StatusCodes.BAD_REQUEST;
    throw error;
  }

  let totalScore = 0;
  let correctAnswers = 0;

  const evaluatedAnswers = answers.map((answer) => {
    const question = questions.find((q) => q._id.toString() === answer.questionId);

    const correctOptionIds = question.options
      .filter((opt) => opt.isCorrect)
      .map((opt) => opt._id.toString());

    const selectedOptionIds = answer.selectedOptions.map((id) => id.toString());

    const isCorrect =
      correctOptionIds.length === selectedOptionIds.length &&
      correctOptionIds.every((id) => selectedOptionIds.includes(id));

    const pointsEarned = isCorrect ? question.points : 0;

    if (isCorrect) correctAnswers++;
    totalScore += pointsEarned;

    return {
      questionId: answer.questionId,
      selectedOptions: answer.selectedOptions,
      isCorrect,
      pointsEarned,
    };
  });

  const maxScore = questions.reduce((sum, q) => sum + q.points, 0);
  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

  const response = new Response({
    quizId,
    userId,
    userName,
    answers: evaluatedAnswers,
    totalScore,
    totalQuestions: answers.length,
    correctAnswers,
    timeTaken,
    percentage: parseFloat(percentage.toFixed(2)),
  });

  await response.save();

  return response;
};
