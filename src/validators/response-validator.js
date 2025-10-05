const Joi = require('joi');

exports.submitResponseSchema = Joi.object({
  answers: Joi.array()
    .items(
      Joi.object({
        questionId: Joi.string().required(),
        selectedOptions: Joi.array().items(Joi.string()).min(1).required(),
      })
    )
    .min(1)
    .required(),
  timeTaken: Joi.number().integer().min(0).default(0),
});
