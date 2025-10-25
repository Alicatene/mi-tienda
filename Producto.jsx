
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/api.js";
import Loading from "../components/Loading.jsx";

function Producto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await api.get(`/productos/${id}`);
        setProducto(res.data);
      } catch (err) {
        console.error("Error al cargar el producto:", err);
        setError("No se pudo cargar el producto.");
      }
    };
    fetchProducto();
  }, [id]);

  if (error) return <p className="text-red-600 text-center mt-4">{error}</p>;
  if (!producto) return <Loading />;

  return (
    <div className="border p-4 rounded shadow max-w-md mx-auto mt-4">
      <img
        src={producto.imagenUrl || "/images/no-image.png"}
        alt={producto.nombre || "Producto"}
        className="w-full h-64 object-cover mb-4 rounded"
      />
      <h2 className="text-2xl font-bold mb-2">{producto.nombre || "Nombre no disponible"}</h2>
      <p className="text-gray-700 mb-2">{producto.descripcion || "Sin descripción"}</p>
      <p className="font-semibold text-lg mb-4">
        {producto.precio !== undefined ? `$${Number(producto.precio).toFixed(2)}` : "Precio no disponible"}
      </p>
      <p className="text-sm text-gray-500">Stock: {producto.stock ?? "N/A"}</p>
    </div>
  );
}

export default Producto;
