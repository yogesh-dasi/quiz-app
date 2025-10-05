const Joi = require('joi');

exports.createQuizSchema = Joi.object({
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().max(1000).allow('', null),
  estimatedDuration: Joi.number().integer().min(1).default(10),
  isActive: Joi.boolean().default(true),
});

exports.updateQuizSchema = Joi.object({
  title: Joi.string().min(3).max(200),
  description: Joi.string().max(1000).allow('', null),
  estimatedDuration: Joi.number().integer().min(1),
  isActive: Joi.boolean(),
});
