import { prisma } from "../utils/prismaClient.js";
import { PLANT_INCLUDE } from "../config/app.config.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const toDate = (value) => value instanceof Date ? value : new Date(`${value}T00:00:00.000Z`);
const normalizePlantData = (body, partial = false) => {
  const data = { ...body };
  if (data.name !== undefined) data.name = data.name.trim();
  if (data.species !== undefined) data.species = data.species.trim();
  if (data.dateAcquired !== undefined) data.dateAcquired = toDate(data.dateAcquired);
  if (data.lastWatered !== undefined) data.lastWatered = toDate(data.lastWatered);
  if (data.waterEvery !== undefined) data.waterEvery = Number(data.waterEvery);
  if (data.categoryId !== undefined) data.categoryId = Number(data.categoryId);
  if (!partial && data.lastWatered === undefined) data.lastWatered = new Date();
  return data;
};

export const getPlants = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.categoryId !== undefined) {
    const categoryId = Number(req.query.categoryId);
    if (!Number.isInteger(categoryId) || categoryId < 1) return sendError(res, "categoryId must be a positive integer", 400);
    where.categoryId = categoryId;
  }
  if (req.query.search) where.OR = [
    { name: { contains: String(req.query.search) } },
    { species: { contains: String(req.query.search) } },
  ];
  const plants = await prisma.plant.findMany({ where, include: PLANT_INCLUDE, orderBy: { createdAt: "desc" } });
  sendSuccess(res, plants, "Plants retrieved successfully");
});

export const getPlantById = asyncHandler(async (req, res) => {
  const plant = await prisma.plant.findUnique({ where: { id: req.resourceId }, include: PLANT_INCLUDE });
  if (!plant) return sendError(res, "Plant not found", 404);
  sendSuccess(res, plant, "Plant retrieved successfully");
});

export const createPlant = asyncHandler(async (req, res) => {
  const plant = await prisma.plant.create({ data: normalizePlantData(req.body), include: PLANT_INCLUDE });
  sendSuccess(res, plant, "Plant created successfully", 201);
});

export const updatePlant = asyncHandler(async (req, res) => {
  const data = normalizePlantData(req.body, true);
  const plant = await prisma.plant.update({ where: { id: req.resourceId }, data, include: PLANT_INCLUDE });
  sendSuccess(res, plant, "Plant updated successfully");
});

export const deletePlant = asyncHandler(async (req, res) => {
  await prisma.plant.delete({ where: { id: req.resourceId } });
  return res.status(204).send();
});
