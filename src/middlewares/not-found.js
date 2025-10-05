const { StatusCodes } = require('http-status-codes');
const {
  response: { errorResponse },
} = require('../utils');

const notFound = (_req, res, _next) => {
  return errorResponse(res, {}, 'API endpoint not found', StatusCodes.NOT_FOUND);
};

module.exports = notFound;
