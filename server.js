// backend/src/server.js
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

// Puerto del servidor (por defecto 4000)
const PORT = process.env.PORT || 4000;

// Arranque del servidor
app.listen(PORT, () => {
  console.log("========================================");
  console.log("🚀 Servidor backend ejecutándose correctamente");
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("========================================");
});

