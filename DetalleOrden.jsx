import React, { useEffect, useState } from "react";
import Header from "../../components/admin/Header.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { api } from "../../api/api.js";
import { useParams } from "react-router-dom";

function DetalleOrden() {
  const { ordenId } = useParams();
  const [detalles, setDetalles] = useState([]);

  useEffect(() => {
    const fetchDetalles = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/pedidos/${ordenId}/detalles`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setDetalles(res.data);
      } catch (err) {
        console.error(err);
        alert("Error cargando los detalles de la orden");
      }
    };
    fetchDetalles();
  }, [ordenId]);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi tienda <small>Detalles</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/admin">Home</a></li>
          <li className="breadcrumb-item"><a href="/admin/compras">Compras</a></li>
          <li className="breadcrumb-item active">Detalle de Compra</li>
        </ol>

        <div className="card mb-4">
          <div className="card-body">
            {detalles.length === 0 ? (
              <p>No hay detalles para esta orden.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Cantidad</th>
                    <th scope="col">Producto</th>
                    <th scope="col">Precio</th>
                    <th scope="col">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {detalles.map((detalle, index) => (
                    <tr key={index}>
                      <td>{detalle.cantidad}</td>
                      <td>{detalle.producto?.nombre || "N/A"}</td>
                      <td>${detalle.producto?.precio?.toFixed(2) || "0.00"}</td>
                      <td>${(detalle.cantidad * (detalle.producto?.precio || 0)).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default DetalleOrden;
