const VALID_STATUSES = ['new', 'in_progress', 'completed'];

function validateCreateOrder(body) {
  const errors = [];
  const { customerName, productName, quantity, totalPrice, status } = body;

  if (customerName === undefined || customerName === null) {
    errors.push('customerName is required');
  } else if (typeof customerName !== 'string' || customerName.trim() === '') {
    errors.push('customerName must be a non-empty string');
  }

  if (productName === undefined || productName === null) {
    errors.push('productName is required');
  } else if (typeof productName !== 'string' || productName.trim() === '') {
    errors.push('productName must be a non-empty string');
  }

  if (quantity === undefined || quantity === null) {
    errors.push('quantity is required');
  } else if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
    errors.push('quantity must be a non-negative integer');
  }

  if (totalPrice === undefined || totalPrice === null) {
    errors.push('totalPrice is required');
  } else if (isNaN(Number(totalPrice)) || Number(totalPrice) <= 0) {
    errors.push('totalPrice must be a number greater than 0');
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
}

function validateUpdateOrder(body) {
  const errors = [];
  const { customerName, productName, quantity, totalPrice, status } = body;

  if (customerName === undefined || customerName === null) {
    errors.push('customerName is required');
  } else if (typeof customerName !== 'string' || customerName.trim() === '') {
    errors.push('customerName must be a non-empty string');
  }

  if (productName === undefined || productName === null) {
    errors.push('productName is required');
  } else if (typeof productName !== 'string' || productName.trim() === '') {
    errors.push('productName must be a non-empty string');
  }

  if (quantity === undefined || quantity === null) {
    errors.push('quantity is required');
  } else if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
    errors.push('quantity must be a non-negative integer');
  }

  if (totalPrice === undefined || totalPrice === null) {
    errors.push('totalPrice is required');
  } else if (isNaN(Number(totalPrice)) || Number(totalPrice) <= 0) {
    errors.push('totalPrice must be a number greater than 0');
  }

  if (status === undefined || status === null) {
    errors.push('status is required');
  } else if (!VALID_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
}

function validatePatchOrder(body) {
  const errors = [];
  const { customerName, productName, quantity, totalPrice, status } = body;

  if (Object.keys(body).length === 0) {
    errors.push('At least one field must be provided for patch');
    return { valid: false, errors };
  }

  if (customerName !== undefined) {
    if (typeof customerName !== 'string' || customerName.trim() === '') {
      errors.push('customerName must be a non-empty string');
    }
  }

  if (productName !== undefined) {
    if (typeof productName !== 'string' || productName.trim() === '') {
      errors.push('productName must be a non-empty string');
    }
  }

  if (quantity !== undefined) {
    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
      errors.push('quantity must be a non-negative integer');
    }
  }

  if (totalPrice !== undefined) {
    if (isNaN(Number(totalPrice)) || Number(totalPrice) <= 0) {
      errors.push('totalPrice must be a number greater than 0');
    }
  }

  if (status !== undefined) {
    if (!VALID_STATUSES.includes(status)) {
      errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateCreateOrder, validateUpdateOrder, validatePatchOrder };
