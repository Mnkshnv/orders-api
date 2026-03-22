const {
  validateCreateOrder,
  validateUpdateOrder,
  validatePatchOrder,
} = require('../validators/order.validator');
const { sendError, sendSuccess } = require('../utils/response.utils');

async function getAllOrders(req, res, next) {
  try {
    const orders = await req.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, 200, {
      data: orders,
      total: orders.length,
    });
  } catch (err) {
    next(err);
  }
}

async function getOrderById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return sendError(res, 400, 'Bad Request', 'id must be a positive integer');
    }

    const order = await req.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      return sendError(res, 404, 'Not Found', `Order with id=${id} not found`);
    }

    return sendSuccess(res, 200, order);
  } catch (err) {
    next(err);
  }
}

async function createOrder(req, res, next) {
  try {
    const { valid, errors } = validateCreateOrder(req.body);

    if (!valid) {
      return sendError(res, 422, 'Unprocessable Entity', errors.join('; '));
    }

    const { customerName, productName, quantity, totalPrice, status } = req.body;

    const order = await req.prisma.order.create({
      data: {
        customerName: customerName.trim(),
        productName: productName.trim(),
        quantity: parseInt(quantity, 10),
        totalPrice: parseFloat(totalPrice),
        status: status || 'new',
      },
    });

    return sendSuccess(res, 201, order);
  } catch (err) {
    next(err);
  }
}

async function updateOrder(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return sendError(res, 400, 'Bad Request', 'id must be a positive integer');
    }

    const { valid, errors } = validateUpdateOrder(req.body);

    if (!valid) {
      return sendError(res, 422, 'Unprocessable Entity', errors.join('; '));
    }

    const existing = await req.prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return sendError(res, 404, 'Not Found', `Order with id=${id} not found`);
    }

    const { customerName, productName, quantity, totalPrice, status } = req.body;

    const updated = await req.prisma.order.update({
      where: { id },
      data: {
        customerName: customerName.trim(),
        productName: productName.trim(),
        quantity: parseInt(quantity, 10),
        totalPrice: parseFloat(totalPrice),
        status,
      },
    });

    return sendSuccess(res, 200, updated);
  } catch (err) {
    next(err);
  }
}

async function patchOrder(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return sendError(res, 400, 'Bad Request', 'id must be a positive integer');
    }

    const { valid, errors } = validatePatchOrder(req.body);

    if (!valid) {
      return sendError(res, 422, 'Unprocessable Entity', errors.join('; '));
    }

    const existing = await req.prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return sendError(res, 404, 'Not Found', `Order with id=${id} not found`);
    }

    const { customerName, productName, quantity, totalPrice, status } = req.body;
    const updateData = {};

    if (customerName !== undefined) updateData.customerName = customerName.trim();
    if (productName !== undefined) updateData.productName = productName.trim();
    if (quantity !== undefined) updateData.quantity = parseInt(quantity, 10);
    if (totalPrice !== undefined) updateData.totalPrice = parseFloat(totalPrice);
    if (status !== undefined) updateData.status = status;

    const updated = await req.prisma.order.update({
      where: { id },
      data: updateData,
    });

    return sendSuccess(res, 200, updated);
  } catch (err) {
    next(err);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return sendError(res, 400, 'Bad Request', 'id must be a positive integer');
    }

    const existing = await req.prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return sendError(res, 404, 'Not Found', `Order with id=${id} not found`);
    }

    await req.prisma.order.delete({ where: { id } });

    return sendSuccess(res, 200, {
      message: `Order with id=${id} deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  patchOrder,
  deleteOrder,
};
