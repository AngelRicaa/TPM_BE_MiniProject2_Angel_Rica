import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import apiRoutes from "./src/routes/index.js";
import { notFoundHandler, errorHandler } from "./src/middlewares/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN;
app.use(cors(allowedOrigin ? { origin: allowedOrigin.split(",").map((item) => item.trim()) } : {}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Nyiram API is healthy" });
});
app.use("/api", apiRoutes);
app.use(express.static(path.join(__dirname, "public")));
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
