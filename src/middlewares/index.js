module.exports = {
  notFound: require('./not-found'),
  globalErrorHandler: require('./global-error-handler'),
  validate: require('./validate'),
  protect: require('./auth-middleware'),
  rateLimiter: require('./rate-limiter'),
};
