const { StatusCodes } = require('http-status-codes');
const { authService } = require('../services');
const {
  response: { successResponse },
} = require('../utils');

exports.registerUser = async (req, res) => {
  const result = await authService.registerUser(req.body);
  return successResponse(res, result, 'User registered successfully', StatusCodes.CREATED);
};

exports.loginUser = async (req, res) => {
  const result = await authService.loginUser(req.body);
  return successResponse(res, result, 'Login successful', StatusCodes.OK);
};
