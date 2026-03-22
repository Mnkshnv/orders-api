const express = require('express');
const router = express.Router();
const { login, logout } = require('../controllers/auth.controller');
const { sendError } = require('../utils/response.utils');

router.post('/login', login);
router.post('/logout', logout);

router
  .route('/login')
  .get(methodNotAllowed)
  .put(methodNotAllowed)
  .patch(methodNotAllowed)
  .delete(methodNotAllowed);

router
  .route('/logout')
  .get(methodNotAllowed)
  .put(methodNotAllowed)
  .patch(methodNotAllowed)
  .delete(methodNotAllowed);

function methodNotAllowed(req, res) {
  res.set('Allow', 'POST');
  return sendError(
    res,
    405,
    'Method Not Allowed',
    `${req.method} is not allowed on ${req.originalUrl}. Use POST.`
  );
}

module.exports = router;
