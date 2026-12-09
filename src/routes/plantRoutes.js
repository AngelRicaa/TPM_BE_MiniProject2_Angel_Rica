import { Router } from "express";
import { getPlants, getPlantById, createPlant, updatePlant, deletePlant } from "../controllers/plantController.js";
import { validateId, validatePlant, validatePlantPatch } from "../middlewares/validator.js";

const router = Router();
router.get("/", getPlants);
router.get("/:id", validateId, getPlantById);
router.post("/", validatePlant, createPlant);
router.put("/:id", validateId, validatePlant, updatePlant);
router.patch("/:id", validateId, validatePlantPatch, updatePlant);
router.delete("/:id", validateId, deletePlant);
export default router;
