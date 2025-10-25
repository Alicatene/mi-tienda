import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { agregarAlCarrito, verCarrito, realizarPedido } from "../controllers/pedidosController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/carrito", agregarAlCarrito);
router.get("/carrito", verCarrito);
router.post("/realizar", realizarPedido);

export default router;
