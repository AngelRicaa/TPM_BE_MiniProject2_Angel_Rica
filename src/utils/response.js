export const sendSuccess = (res, data, message = "Success", status = 200) =>
  res.status(status).json({ success: true, message, data });

export const sendError = (res, message, status = 400, details = undefined) =>
  res.status(status).json({ success: false, message, ...(details ? { details } : {}) });
