// src/components/usuario/ProductoList.jsx
import React from "react";
import ProductoCard from "./ProductoCard";

function ProductoList({ productos = [] }) {
  if (!productos.length) {
    return <p className="text-center text-gray-500">No hay productos disponibles.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {productos.map((p) => (
        <ProductoCard key={p.id} producto={p} />
      ))}
    </div>
  );
}

export default ProductoList;
