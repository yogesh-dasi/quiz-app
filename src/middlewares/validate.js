const { StatusCodes } = require('http-status-codes');

module.exports = (schema, property = 'body') => {
  return (req, res, next) => {
    const data = req[property] || {};

    const { error, value } = schema.validate(data, {
      abortEarly: false,
    });

    if (error) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        errors: error.details.map((err) => ({
          field: err.context.key,
          message: err.message,
        })),
      });
    }

    req[property] = value;
    next();
  };
};
