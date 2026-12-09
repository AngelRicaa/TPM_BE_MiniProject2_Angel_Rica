import { sendError } from "../utils/response.js";

export const notFoundHandler = (req, res, _next) => {
  sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
};

export const errorHandler = (error, _req, res, _next) => {
  console.error(error);
  if (error.code === "P2025") return sendError(res, "Resource not found", 404);
  if (error.code === "P2002") return sendError(res, "A record with this value already exists", 400);
  if (error.code === "P2003") return sendError(res, "Related record does not exist or is still referenced", 400);
  if (error.code === "P2011" || error.code === "P2012" || error.code === "P2000") return sendError(res, "Invalid or incomplete data", 400);
  if (error instanceof SyntaxError && "body" in error) return sendError(res, "Request body contains invalid JSON", 400);
  return sendError(res, "Internal server error", 500);
};
