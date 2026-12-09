import { sendError } from "../utils/response.js";

export const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return sendError(res, "ID must be a positive integer", 400);
  req.resourceId = id;
  next();
};

export const validatePlant = (req, res, next) => {
  const { name, species, dateAcquired, waterEvery, light, categoryId } = req.body;
  const errors = [];
  if (typeof name !== "string" || name.trim().length < 2) errors.push("name must contain at least 2 characters");
  if (typeof species !== "string" || !species.trim()) errors.push("species is required");
  if (!dateAcquired || Number.isNaN(Date.parse(dateAcquired))) errors.push("dateAcquired must be a valid date");
  if (!Number.isInteger(Number(waterEvery)) || Number(waterEvery) < 1 || Number(waterEvery) > 60) errors.push("waterEvery must be an integer between 1 and 60");
  if (typeof light !== "string" || !light.trim()) errors.push("light is required");
  if (!Number.isInteger(Number(categoryId)) || Number(categoryId) < 1) errors.push("categoryId must be a positive integer");
  if (req.method === "POST" && req.body.lastWatered && Number.isNaN(Date.parse(req.body.lastWatered))) errors.push("lastWatered must be a valid date");
  if (errors.length) return sendError(res, "Validation failed", 400, errors);
  next();
};

export const validatePlantPatch = (req, res, next) => {
  const allowed = ["name", "species", "dateAcquired", "waterEvery", "light", "notes", "lastWatered", "categoryId"];
  const keys = Object.keys(req.body ?? {});
  if (!keys.length) return sendError(res, "Request body must not be empty", 400);
  const unknown = keys.filter((key) => !allowed.includes(key));
  if (unknown.length) return sendError(res, "Unknown field(s)", 400, unknown);
  if (req.body.name !== undefined && (typeof req.body.name !== "string" || req.body.name.trim().length < 2)) return sendError(res, "name must contain at least 2 characters", 400);
  if (req.body.species !== undefined && (typeof req.body.species !== "string" || !req.body.species.trim())) return sendError(res, "species is required", 400);
  if (req.body.dateAcquired !== undefined && Number.isNaN(Date.parse(req.body.dateAcquired))) return sendError(res, "dateAcquired must be a valid date", 400);
  if (req.body.lastWatered !== undefined && Number.isNaN(Date.parse(req.body.lastWatered))) return sendError(res, "lastWatered must be a valid date", 400);
  if (req.body.waterEvery !== undefined && (!Number.isInteger(Number(req.body.waterEvery)) || Number(req.body.waterEvery) < 1 || Number(req.body.waterEvery) > 60)) return sendError(res, "waterEvery must be an integer between 1 and 60", 400);
  if (req.body.categoryId !== undefined && (!Number.isInteger(Number(req.body.categoryId)) || Number(req.body.categoryId) < 1)) return sendError(res, "categoryId must be a positive integer", 400);
  if (req.body.light !== undefined && (typeof req.body.light !== "string" || !req.body.light.trim())) return sendError(res, "light is required", 400);
  next();
};

export const validateCategory = (req, res, next) => {
  const { name } = req.body;
  if (typeof name !== "string" || name.trim().length < 2) return sendError(res, "Category name must contain at least 2 characters", 400);
  next();
};
