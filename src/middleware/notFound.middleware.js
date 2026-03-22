const { sendError } = require('../utils/response.utils');

function notFound(req, res) {
  return sendError(
    res,
    404,
    'Not Found',
    `Route ${req.method} ${req.originalUrl} does not exist`
  );
}

module.exports = notFound;
