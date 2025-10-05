const { Question, Quiz } = require('../models');
const { StatusCodes } = require('http-status-codes');

exports.createQuestion = async (quizId, data) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = StatusCodes.NOT_FOUND;
    throw error;
  }

  const questionCount = await Question.countDocuments({ quizId });

  const question = new Question({
    ...data,
    quizId,
    order: data.order !== undefined ? data.order : questionCount,
  });

  await question.save();

  await Quiz.findByIdAndUpdate(quizId, {
    $inc: { totalQuestions: 1 },
  });

  return question;
};

exports.getQuestionsByQuizId = async (quizId, page = 1, limit = 10) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error('Quiz not found', StatusCodes.NOT_FOUND);
  }

  const skip = (page - 1) * limit;
  const questions = await Question.find({ quizId }).sort({ order: 1 }).skip(skip).limit(limit);

  const total = await Question.countDocuments({ quizId });

  return {
    questions,
    total,
    page,
    limit,
  };
};

exports.updateQuestionById = async (quizId, questionId, data) => {
  const question = await Question.findOne({ _id: questionId, quizId });

  if (!question) {
    throw new Error('Question not found', StatusCodes.NOT_FOUND);
  }

  Object.assign(question, data);
  await question.save();

  return question;
};

exports.deleteQuestionById = async (quizId, questionId) => {
  const question = await Question.findOneAndDelete({ _id: questionId, quizId });

  if (!question) {
    throw new Error('Question not found', StatusCodes.NOT_FOUND);
  }

  await Quiz.findByIdAndUpdate(quizId, {
    $inc: { totalQuestions: -1 },
  });

  return question;
};

exports.reorderQuestions = async (quizId, questionsOrder) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error('Quiz not found', StatusCodes.NOT_FOUND);
  }

  const bulkOps = questionsOrder.map((item, index) => ({
    updateOne: {
      filter: { _id: item.questionId, quizId },
      update: { $set: { order: index } },
    },
  }));

  await Question.bulkWrite(bulkOps);

  const questions = await Question.find({ quizId }).sort({ order: 1 });

  return questions;
};
