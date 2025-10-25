
import React, { useEffect, useState } from "react";
import Header from "../../components/admin/Header.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { api } from "../../api/api.js";
import { Link } from "react-router-dom";

function Ordenes() {
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    const fetchOrdenes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/pedidos", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrdenes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrdenes();
  }, []);

  return (
    <div>
      <Header />

      <div className="container">
        <h1 className="mt-4 mb-3">
          Mi tienda <small>Órdenes</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/admin">Home</Link></li>
          <li className="breadcrumb-item active">Órdenes</li>
        </ol>

        <div className="card mb-4">
          <div className="card-body">
            {ordenes.length === 0 ? (
              <p>No hay órdenes disponibles</p>
            ) : (
              <div className="row">
                <div className="col-lg-12">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">ID de Orden</th>
                        <th scope="col">Fecha</th>
                        <th scope="col">Valor</th>
                        <th scope="col">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordenes.map((orden) => (
                        <tr key={orden.id}>
                          <td>{orden.id}</td>
                          <td>{new Date(orden.createdAt).toLocaleDateString()}</td>
                          <td>${orden.total.toFixed(2)}</td>
                          <td>
                            <Link
                              to={`/admin/detalleorden/${orden.id}`}
                              className="btn btn-success"
                            >
                              Ver Detalle
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Ordenes;
