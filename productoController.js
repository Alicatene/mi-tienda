import prisma from "../utils/prisma.js";

/**
 * Obtener todos los productos
 */
export const getProductos = async (req, res) => {
  try {
    const productos = await prisma.Producto.findMany();
    res.status(200).json(productos);
  } catch (error) {
    console.error("❌ Error al obtener productos:", error);
    res.status(500).json({
      error: "Error al obtener productos",
      detalle: error.message,
    });
  }
};

/**
 * Obtener un producto por ID
 */
export const getProductoById = async (req, res) => {
  const { id } = req.params;
  try {
    const producto = await prisma.Producto.findUnique({
      where: { id: Number(id) },
    });

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json(producto);
  } catch (error) {
    console.error("❌ Error al obtener producto:", error);
    res.status(500).json({
      error: "Error al obtener producto",
      detalle: error.message,
    });
  }
};

/**
 * Crear un nuevo producto
 */
export const crearProducto = async (req, res) => {
  const { nombre, descripcion, precio, stock, imagenUrl } = req.body;

  try {
    const nuevoProducto = await prisma.Producto.create({
      data: {
        nombre,
        descripcion,
        precio: Number(precio),
        stock: Number(stock),
        imagenUrl,
      },
    });

    res.status(201).json(nuevoProducto);
  } catch (error) {
    console.error("❌ Error al crear producto:", error);
    res.status(500).json({
      error: "Error al crear producto",
      detalle: error.message,
    });
  }
};

/**
 * Actualizar un producto existente
 */
export const actualizarProducto = async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, precio, stock, imagenUrl } = req.body;

  try {
    const productoActualizado = await prisma.Producto.update({
      where: { id: Number(id) },
      data: {
        nombre,
        descripcion,
        precio: Number(precio),
        stock: Number(stock),
        imagenUrl,
      },
    });

    res.status(200).json(productoActualizado);
  } catch (error) {
    console.error("❌ Error al actualizar producto:", error);
    res.status(500).json({
      error: "Error al actualizar producto",
      detalle: error.message,
    });
  }
};

/**
 * Eliminar un producto
 */
export const eliminarProducto = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.Producto.delete({
      where: { id: Number(id) },
    });

    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error);
    res.status(500).json({
      error: "Error al eliminar producto",
      detalle: error.message,
    });
  }
};
