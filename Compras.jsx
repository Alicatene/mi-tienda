
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HeaderUser from "@/components/usuario/HeaderUser.jsx";
import Footer from "@/components/usuario/Footer.jsx";
import { api } from "@/api/api.js";

function Compras() {
  const [ordenes, setOrdenes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchOrdenes = async () => {
      try {
        const res = await api.get("/usuario/ordenes", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrdenes(res.data || []);
      } catch (err) {
        console.error("Error al cargar las compras:", err);
      }
    };

    fetchOrdenes();
  }, [navigate]);

  return (
    <div>
      <HeaderUser />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi Tienda <small>Compras</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item active">Compras</li>
        </ol>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-lg-12">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>No. de Orden</th>
                      <th>Fecha</th>
                      <th>Valor (€)</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordenes.length > 0 ? (
                      ordenes.map((orden) => (
                        <tr key={orden.id}>
                          <td>{orden.numero}</td>
                          <td>
                            {new Date(orden.fechaCreacion).toLocaleDateString("es-ES")}
                          </td>
                          <td>{orden.total ? orden.total.toFixed(2) : "0.00"}</td>
                          <td>
                            <Link
                              to={`/detalle/${orden.id}`}
                              className="btn btn-success btn-sm"
                            >
                              Ver Detalle
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No tienes compras registradas.
                        </td>
                      </tr>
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

export default Compras;
