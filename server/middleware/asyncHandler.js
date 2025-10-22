// This is a simple wrapper to avoid try/catch blocks in async/await functions
// It handles errors by passing them to the next middleware
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
