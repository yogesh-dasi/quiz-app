const Joi = require('joi');

exports.createQuestionSchema = Joi.object({
  questionText: Joi.string().min(5).max(500).required(),
  questionType: Joi.string()
    .valid('multiple-choice', 'true-false', 'multi-select')
    .default('multiple-choice'),
  options: Joi.array()
    .items(
      Joi.object({
        text: Joi.string().required(),
        isCorrect: Joi.boolean().default(false),
      })
    )
    .min(2)
    .max(4)
    .required(),
  points: Joi.number().integer().min(1).default(1),
  order: Joi.number().integer().min(0),
  explanation: Joi.string().max(500).allow(''),
});

exports.updateQuestionSchema = Joi.object({
  questionText: Joi.string().min(5).max(500),
  questionType: Joi.string().valid('multiple-choice', 'true-false', 'multi-select'),
  options: Joi.array()
    .items(
      Joi.object({
        _id: Joi.string(),
        text: Joi.string().required(),
        isCorrect: Joi.boolean().default(false),
      })
    )
    .min(2)
    .max(6),
  points: Joi.number().integer().min(1),
  order: Joi.number().integer().min(0),
  explanation: Joi.string().max(500).allow(''),
}).min(1);

exports.reorderQuestionsSchema = Joi.object({
  questionsOrder: Joi.array()
    .items(
      Joi.object({
        questionId: Joi.string().required(),
      })
    )
    .min(1)
    .required(),
});
