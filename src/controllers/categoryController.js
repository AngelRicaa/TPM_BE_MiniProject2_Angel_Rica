import { prisma } from "../utils/prismaClient.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const getCategories = asyncHandler(async (_req, res) => {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { plants: true } } },
    orderBy: { name: "asc" },
  });
  sendSuccess(res, categories, "Categories retrieved successfully");
});

export const getCategoryById = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { id: req.resourceId },
    include: { plants: true },
  });
  if (!category) return sendError(res, "Category not found", 404);
  sendSuccess(res, category, "Category retrieved successfully");
});

export const createCategory = asyncHandler(async (req, res) => {
  const category = await prisma.category.create({
    data: { name: req.body.name.trim(), description: req.body.description?.trim() || null },
  });
  sendSuccess(res, category, "Category created successfully", 201);
});

export const updateCategory = asyncHandler(async (req, res) => {
  const data = {};
  if (req.body.name !== undefined) {
    if (typeof req.body.name !== "string" || req.body.name.trim().length < 2) return sendError(res, "Category name must contain at least 2 characters", 400);
    data.name = req.body.name.trim();
  }
  if (req.body.description !== undefined) data.description = req.body.description?.trim() || null;
  if (!Object.keys(data).length) return sendError(res, "Provide name or description to update", 400);
  const category = await prisma.category.update({ where: { id: req.resourceId }, data, include: { _count: { select: { plants: true } } } });
  sendSuccess(res, category, "Category updated successfully");
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await prisma.category.delete({ where: { id: req.resourceId } });
  return res.status(204).send();
});
