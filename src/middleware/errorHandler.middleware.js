const { sendError } = require('../utils/response.utils');

function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message || err);

  if (err.code === 'P2002') {
    return sendError(res, 422, 'Unprocessable Entity', 'Unique constraint violation');
  }
  if (err.code === 'P2025') {
    return sendError(res, 404, 'Not Found', 'Record not found');
  }
  if (err.code === 'P2003') {
    return sendError(res, 422, 'Unprocessable Entity', 'Foreign key constraint violation');
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return sendError(res, 400, 'Bad Request', 'Malformed JSON in request body');
  }

  if (err.status) {
    return sendError(res, err.status, err.message, err.details);
  }

  return sendError(res, 500, 'Internal Server Error', err.message || 'An unexpected error occurred');
}

module.exports = errorHandler;
