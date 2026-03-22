const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  patchOrder,
  deleteOrder,
} = require('../controllers/orders.controller');
const { sendError } = require('../utils/response.utils');

router.use(authMiddleware);

router
  .route('/')
  .get(getAllOrders)
  .post(createOrder)
  .put(methodNotAllowed(['GET', 'POST']))
  .patch(methodNotAllowed(['GET', 'POST']))
  .delete(methodNotAllowed(['GET', 'POST']));

router
  .route('/:id')
  .get(getOrderById)
  .put(updateOrder)
  .patch(patchOrder)
  .delete(deleteOrder)
  .post(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

function methodNotAllowed(allowed) {
  return function (req, res) {
    res.set('Allow', allowed.join(', '));
    return sendError(
      res,
      405,
      'Method Not Allowed',
      `${req.method} is not allowed on ${req.originalUrl}. Allowed: ${allowed.join(', ')}`
    );
  };
}

module.exports = router;
