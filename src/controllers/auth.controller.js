const bcrypt = require('bcryptjs');
const { generateToken } = require('../utils/jwt.utils');
const { sendError, sendSuccess } = require('../utils/response.utils');

async function login(req, res, next) {
  try {
    const { login, password } = req.body;

    if (!login || typeof login !== 'string' || login.trim() === '') {
      return sendError(res, 400, 'Bad Request', 'login is required and must be a non-empty string');
    }

    if (!password || typeof password !== 'string' || password.trim() === '') {
      return sendError(res, 400, 'Bad Request', 'password is required and must be a non-empty string');
    }

    const user = await req.prisma.user.findUnique({
      where: { login: login.trim() },
    });

    if (!user) {
      return sendError(res, 401, 'Unauthorized', 'Invalid login or password');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return sendError(res, 401, 'Unauthorized', 'Invalid login or password');
    }

    const token = generateToken({ userId: user.id, login: user.login });

    return sendSuccess(res, 200, {
      message: 'Login successful',
      token,
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
      user: {
        id: user.id,
        login: user.login,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function logout(req, res) {
  return sendSuccess(res, 200, {
    message: 'Logout successful. Please discard your token on the client side.',
  });
}

module.exports = { login, logout };
