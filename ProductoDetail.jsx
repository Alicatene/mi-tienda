// src/pages/usuario/productohome.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/api.js";

function ProductoDetail() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await api.get(`/productos/${id}`);
        setProducto(res.data);
      } catch (err) {
        console.error("Error al cargar el producto:", err);
      }
    };
    fetchProducto();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await api.post(
        "/pedidos/carrito",
        { productoId: producto.id, cantidad },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Producto añadido al carrito");
    } catch (err) {
      console.error("Error al añadir al carrito:", err);
      alert("No se pudo añadir el producto al carrito");
    }
  };

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <div className="container mt-5">
      <h1 className="mt-4 mb-3">{producto.nombre}</h1>
      <div className="row">
        <div className="col-lg-6">
          <img
            src={producto.imagenUrl || "https://via.placeholder.com/400"}
            alt={producto.nombre}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-lg-6">
          <p>{producto.descripcion}</p>
          <h4>Precio: €{producto.precio}</h4>
          <div className="mb-3">
            <label>Cantidad:</label>
            <input
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              className="form-control w-25"
            />
          </div>
          <button
            onClick={handleAddToCart}
            className="btn btn-dark"
          >
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductoDetail;
