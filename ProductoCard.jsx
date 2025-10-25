import React from "react";
import { Link } from "react-router-dom";

function ProductoCard({ producto }) {
  return (
    <div className="border p-6 rounded-lg shadow-lg bg-white hover:shadow-xl transition">
      <img
        src={producto.imagenUrl || "/images/placeholder.jpg"}
        alt={producto.nombre}
        className="w-full h-48 object-cover mb-4 rounded"
      />
      <h3 className="text-lg font-semibold">{producto.nombre}</h3>
      <p className="text-gray-700 mt-1">{producto.descripcion}</p>
      <p className="text-blue-600 font-bold mt-2">
        €{parseFloat(producto.precio).toFixed(2)}
      </p>
      <Link
        to={`/producto/${producto.id}`}
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Ver detalle
      </Link>
    </div>
  );
}

export default ProductoCard;
