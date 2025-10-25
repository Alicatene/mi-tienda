// backend/src/app.js
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

// Importar rutas
import productosRoutes from "./routes/productos.js";
import usuariosRoutes from "./routes/usuarios.js";
import pedidosRoutes from "./routes/pedidos.js";

// Configurar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();

// === Middlewares ===
app.use(cors()); // Permite peticiones del frontend
app.use(express.json()); // Parsear JSON en peticiones
app.use(morgan("dev")); // Logs en consola

// === Rutas API ===
app.use("/api/productos", productosRoutes); // ← esta línea ya está bien
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/pedidos", pedidosRoutes);

// === Ruta raíz para testear ===
app.get("/", (req, res) => {
  res.json({ message: "✅ Mi Tienda API funcionando correctamente." });
});

// === Manejo de errores 404 ===
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

export default app;
