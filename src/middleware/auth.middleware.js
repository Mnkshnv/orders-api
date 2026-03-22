const { verifyToken } = require('../utils/jwt.utils');
const { sendError } = require('../utils/response.utils');

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return sendError(res, 401, 'Unauthorized', 'Authorization header is missing');
  }

  if (!authHeader.startsWith('Bearer ')) {
    return sendError(res, 401, 'Unauthorized', 'Authorization header must be: Bearer <token>');
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return sendError(res, 401, 'Unauthorized', 'Token is missing');
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Unauthorized', 'Token has expired');
    }
    if (err.name === 'JsonWebTokenError') {
      return sendError(res, 401, 'Unauthorized', 'Invalid token');
    }
    return sendError(res, 401, 'Unauthorized', 'Token verification failed');
  }
}

module.exports = authMiddleware;
