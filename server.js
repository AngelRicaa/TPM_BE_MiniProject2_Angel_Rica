import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Nyiram server is running at http://localhost:${PORT}`);
  console.log(`API health check: http://localhost:${PORT}/api/health`);
});
