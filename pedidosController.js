// backend/src/controllers/pedidoController.js
import prisma from "../utils/prisma.js";

export const agregarAlCarrito = async (req, res) => {
  const { productoId, cantidad } = req.body;
  const usuarioId = req.usuario.id;

  if (!cantidad || cantidad <= 0) return res.status(400).json({ error: "Cantidad inválida" });

  try {
    // Buscar un pedido pendiente del usuario
    let pedido = await prisma.pedido.findFirst({
      where: { usuarioId, estado: "PENDIENTE" },
    });

    if (!pedido) {
      pedido = await prisma.pedido.create({
        data: { usuarioId, total: 0 },
      });
    }

    // Verificar producto
    const producto = await prisma.producto.findUnique({ where: { id: productoId } });
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

    await prisma.pedidoItem.create({
      data: {
        pedidoId: pedido.id,
        productoId,
        cantidad,
      },
    });

    // Actualizar total
    const items = await prisma.pedidoItem.findMany({
      where: { pedidoId: pedido.id },
      include: { producto: true },
    });
    const total = items.reduce((acc, i) => acc + i.cantidad * i.producto.precio, 0);

    await prisma.pedido.update({
      where: { id: pedido.id },
      data: { total },
    });

    res.json({
      message: "Producto agregado al carrito",
      pedido: {
        id: pedido.id,
        total,
        items: items.map((i) => ({
          id: i.id,
          productoId: i.productoId,
          nombre: i.producto.nombre,
          precio: i.producto.precio,
          cantidad: i.cantidad,
        })),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error agregando al carrito" });
  }
};

export const verCarrito = async (req, res) => {
  const usuarioId = req.usuario.id;
  try {
    const pedido = await prisma.pedido.findFirst({
      where: { usuarioId, estado: "PENDIENTE" },
      include: { items: { include: { producto: true } } },
    });

    if (!pedido) return res.json({ items: [], total: 0 });

    res.json({
      id: pedido.id,
      total: pedido.total,
      items: pedido.items.map((i) => ({
        id: i.id,
        productoId: i.productoId,
        nombre: i.producto.nombre,
        precio: i.producto.precio,
        cantidad: i.cantidad,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo carrito" });
  }
};

export const realizarPedido = async (req, res) => {
  const usuarioId = req.usuario.id;
  try {
    const pedido = await prisma.pedido.findFirst({
      where: { usuarioId, estado: "PENDIENTE" },
      include: { items: { include: { producto: true } } },
    });

    if (!pedido || pedido.items.length === 0)
      return res.status(400).json({ error: "Carrito vacío" });

    await prisma.pedido.update({
      where: { id: pedido.id },
      data: { estado: "COMPLETADO" },
    });

    res.json({
      message: "Pedido realizado",
      pedido: {
        id: pedido.id,
        total: pedido.total,
        items: pedido.items.map((i) => ({
          id: i.id,
          productoId: i.productoId,
          nombre: i.producto.nombre,
          precio: i.producto.precio,
          cantidad: i.cantidad,
        })),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error realizando pedido" });
  }
};
