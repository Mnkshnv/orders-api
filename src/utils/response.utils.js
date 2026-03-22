function sendError(res, status, message, details = undefined) {
  const body = { status, message };
  if (details !== undefined && details !== null) {
    body.details = details;
  }
  return res.status(status).json(body);
}

function sendSuccess(res, status, data) {
  return res.status(status).json(data);
}

module.exports = { sendError, sendSuccess };
