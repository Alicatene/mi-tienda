// src/api/api.js
import axios from "axios";

// Crear instancia de Axios apuntando al backend
export const api = axios.create({
  baseURL: "http://localhost:4000/api", // Asegúrate de que coincide con el backend
  headers: { "Content-Type": "application/json" },
});

// Interceptor para agregar token automáticamente si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Funciones helper para API

// --- Auth ---
export const registerUser = (data) => api.post("/usuarios/register", data);
export const loginUser = (data) => api.post("/usuarios/login", data);

// --- Productos ---
export const getProductos = () => api.get("/productos");
export const getProductoById = (id) => api.get(`/productos/${id}`);
export const crearProducto = (data) => api.post("/productos", data);
export const actualizarProducto = (id, data) => api.put(`/productos/${id}`, data);
export const eliminarProducto = (id) => api.delete(`/productos/${id}`);

// --- Pedidos / Carrito ---
export const agregarAlCarrito = (data) => api.post("/pedidos/carrito", data);
export const verCarrito = () => api.get("/pedidos/carrito");
export const realizarPedido = () => api.post("/pedidos/realizar");
