// src/pages/admin/Usuarios.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/admin/Header.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { api } from "../../api/api.js";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await api.get("/usuarios");
        setUsuarios(res.data);
      } catch (err) {
        console.error(err);
        alert("❌ Error al cargar usuarios");
      }
    };
    fetchUsuarios();
  }, []);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi Tienda <small>Usuarios</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">Home</li>
          <li className="breadcrumb-item active">Usuarios</li>
        </ol>

        <h2>Listado de Usuarios</h2>
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length > 0 ? (
              usuarios.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.nombre}</td>
                  <td>{user.email}</td>
                  <td>{user.rol}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No hay usuarios registrados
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

export default Usuarios;

