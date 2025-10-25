import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/api.js"; // Usamos tu instancia de axios centralizada

const ProductHome = () => {
  const { id } = useParams(); // obtenemos el ID del producto de la URL
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await api.get(`/productos/${id}`);
        setProducto(res.data);
      } catch (err) {
        console.error("Error al cargar el producto:", err);
        alert("No se pudo cargar el producto.");
      }
    };
    fetchProducto();
  }, [id]);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!producto) return;

    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const body = {
        id: producto.id,
        cantidad: Number(cantidad),
      };

      const headers = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      await api.post("/cart", body, { headers });

      alert("Producto añadido al carrito");
    } catch (err) {
      console.error("Error al añadir al carrito:", err);
      alert("No se pudo añadir el producto al carrito");
    } finally {
      setLoading(false);
    }
  };

  if (!producto) return <p className="text-center mt-5">Cargando producto...</p>;

  return (
    <div className="container mt-5">
      <h1 className="mt-4 mb-3">Spring eCommerce <small>Producto</small></h1>
      <ol className="breadcrumb">
        <li className="breadcrumb-item"><a href="/">Home</a></li>
        <li className="breadcrumb-item active">Producto</li>
      </ol>

      <div className="card mb-4 shadow-sm">
        <div className="card-body row">
          <div className="col-lg-6">
            <img
              src={producto.imagen ? `/images/${producto.imagen}` : "/images/no-image.png"}
              alt={producto.nombre}
              className="img-fluid rounded"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
          </div>
          <div className="col-lg-6">
            <form onSubmit={handleAddToCart}>
              <h2 className="card-title">{producto.nombre}</h2>
              <ul className="list-group mb-3">
                <li className="list-group-item"><h5>Precio: {producto.precio.toFixed(2)} €</h5></li>
                <li className="list-group-item"><p>Descripción: {producto.descripcion}</p></li>
                <li className="list-group-item">
                  <h6>
                    Cantidad:{" "}
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={cantidad}
                      onChange={(e) => setCantidad(e.target.value)}
                      className="border rounded p-1 w-20 text-center"
                    />
                  </h6>
                </li>
              </ul>
              <button
                type="submit"
                className="btn btn-dark"
                disabled={loading}
              >
                {loading ? "Añadiendo..." : "Añadir al carrito"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductHome;
