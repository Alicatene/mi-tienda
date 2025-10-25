import React, { useEffect, useState } from "react";
import Header from "../../components/admin/Header.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { api } from "../../api/api.js";

function Dashboard() {
  const [productos, setProductos] = useState([]);
  const [ordenes, setOrdenes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productosRes, ordenesRes, usuariosRes] = await Promise.all([
          api.get("/productos"),
          api.get("/pedidos"),
          api.get("/usuarios"),
        ]);

        setProductos(productosRes.data);
        setOrdenes(ordenesRes.data);
        setUsuarios(usuariosRes.data);
      } catch (err) {
        console.error(err);
        alert("Error cargando datos del dashboard");
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">Dashboard</h1>

        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card h-100 text-center p-3 border-primary">
              <h4 className="card-title">Productos</h4>
              <p className="card-text">{productos.length}</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card h-100 text-center p-3 border-success">
              <h4 className="card-title">Órdenes</h4>
              <p className="card-text">{ordenes.length}</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card h-100 text-center p-3 border-info">
              <h4 className="card-title">Usuarios</h4>
              <p className="card-text">{usuarios.length}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Dashboard;
