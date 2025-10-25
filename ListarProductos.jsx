// src/pages/admin/productos/ListarProductos.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../../../components/admin/Header.jsx";
import Footer from "../../../components/admin/Footer.jsx";
import { api } from "../../../api/api.js";

function ListarProductos() {
  const [productos, setProductos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await api.get("/productos");
        setProductos(res.data);
      } catch (err) {
        console.error(err);
        alert("❌ Error al cargar productos");
      }
    };
    fetchProductos();
  }, []);

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      await api.delete(`/productos/${id}`);
      setProductos(productos.filter((p) => p.id !== id));
      alert("✅ Producto eliminado correctamente");
    } catch (err) {
      console.error(err);
      alert("❌ Error al eliminar producto");
    }
  };

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi Tienda <small>Productos</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">Home</li>
          <li className="breadcrumb-item active">Ver Productos</li>
        </ol>

        <div className="mb-3">
          <Link to="/admin/productos/crear" className="btn btn-primary">
            Crear Producto
          </Link>
        </div>

        <h2>Productos</h2>
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Inventario</th>
              <th>Precio</th>
              <th colSpan="2" className="text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {productos.length > 0 ? (
              productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>{producto.descripcion}</td>
                  <td>{producto.stock}</td>
                  <td>{producto.precio.toFixed(2)} €</td>
                  <td className="text-center">
                    <button
                      onClick={() =>
                        navigate(`/admin/productos/edit/${producto.id}`)
                      }
                      className="btn btn-warning btn-sm"
                    >
                      Editar
                    </button>
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => handleEliminar(producto.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay productos disponibles
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Footer />
    </div>
  );
}

export default ListarProductos;
