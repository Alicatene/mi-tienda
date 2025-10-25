// backend/src/services/productoService.js
import prisma from "../utils/prisma.js";

/**
 * Listar todos los productos, ordenados por fecha de creación descendente.
 * Asegúrate de que el modelo Producto tenga el campo 'createdAt'.
 */
export const listarProductos = async () => {
  try {
    return await prisma.producto.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error) {
    console.error("❌ Error al listar productos:", error);
    throw new Error("Error al listar productos");
  }
};

/**
 * Obtener un producto por su ID.
 * Convierte el ID a número para evitar errores si viene como string desde la URL.
 */
export const obtenerProductoPorId = async (id) => {
  try {
    return await prisma.producto.findUnique({ where: { id: Number(id) } });
  } catch (error) {
    console.error(`❌ Error al obtener producto con id ${id}:`, error);
    throw new Error("Error al obtener producto");
  }
};
