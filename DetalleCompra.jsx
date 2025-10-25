
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import HeaderUser from "../../components/usuario/HeaderUser.jsx";
import Footer from "../../components/usuario/Footer.jsx";
import { api } from "../../api/api.js";

function DetalleCompra() {
  const [detalles, setDetalles] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchDetalles = async () => {
      try {
        const res = await api.get(`/usuario/detalle/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDetalles(res.data.detalles || []);
      } catch (err) {
        console.error("Error al obtener los detalles de la compra:", err);
      }
    };

    fetchDetalles();
  }, [id, navigate]);

  return (
    <div>
      <HeaderUser />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi Tienda <small>Detalles</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/usuario/compras">Compras</Link>
          </li>
          <li className="breadcrumb-item active">Detalle de Compra</li>
        </ol>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-lg-12">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Cantidad</th>
                      <th>Producto</th>
                      <th>Precio (€)</th>
                      <th>Total (€)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detalles.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No hay detalles para esta compra.
                        </td>
                      </tr>
                    ) : (
                      detalles.map((detalle, index) => (
                        <tr key={index}>
                          <td>{detalle.cantidad}</td>
                          <td>{detalle.nombre}</td>
                          <td>{detalle.precio ? detalle.precio.toFixed(2) : "0.00"}</td>
                          <td>{detalle.total ? detalle.total.toFixed(2) : "0.00"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default DetalleCompra;
