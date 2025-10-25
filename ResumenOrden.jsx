import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/usuario/Header.jsx";
import HeaderUser from "../../components/usuario/HeaderUser.jsx";
import Footer from "../../components/usuario/Footer.jsx";
import { api } from "../../api/api.js";

function ResumenOrden() {
  const [carrito, setCarrito] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogged(!!token);

    const fetchCarrito = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/pedidos/carrito");
        const data = res.data || {};
        let items = [];
        let total = 0;

        if (data.items) {
          items = data.items;
          total = data.total ?? 0;
        } else if (data.pedido) {
          items = data.pedido.items || [];
          total = data.pedido.total || 0;
        } else {
          items = Array.isArray(data) ? data : [];
        }

        // Normalizar items
        const normalizedItems = items.map((item) => {
          const prod = item.producto || item;
          const cantidad = item.cantidad ?? prod.cantidad ?? 1;
          const precio = Number(prod.precio ?? item.precio ?? 0);
          return {
            nombre: item.nombre ?? prod.nombre ?? prod.title ?? "Producto",
            precio,
            cantidad,
            total: Number(item.total ?? cantidad * precio),
          };
        });

        setCarrito({ items: normalizedItems, total });
      } catch (err) {
        console.error("Error cargando carrito/resumen:", err);
        setError("No se pudo cargar el carrito. Intenta nuevamente.");
      } finally {
        setLoading(false);
      }
    };

    fetchCarrito();
  }, []);

  const handleGenerarOrden = async () => {
    if (!window.confirm("¿Generar la orden y finalizar la compra?")) return;

    try {
      const res = await api.post("/pedidos/realizar");
      alert(res.data?.message ?? "Orden generada correctamente");
      navigate("/usuario/compras");
    } catch (err) {
      console.error("Error al generar la orden:", err);
      alert(err.response?.data?.error ?? "Error al generar la orden");
    }
  };

  const usuario = (() => {
    try {
      const u = JSON.parse(localStorage.getItem("usuario"));
      return u || null;
    } catch {
      return null;
    }
  })();

  if (loading) return <p className="container mt-5">Cargando resumen...</p>;

  return (
    <div>
      {isLogged ? <HeaderUser /> : <Header />}

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi tienda <small>Resumen de la orden</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active">Orden</li>
        </ol>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-lg-9">
                <div className="card-body">
                  <h5 className="card-title">DATOS ORDEN</h5>
                  <h6>Nombre: {usuario?.nombre ?? "—"}</h6>
                  <h6>Correo: {usuario?.email ?? "—"}</h6>
                  <h6>Dirección: {usuario?.direccion ?? "—"}</h6>

                  <h5 className="card-title mt-3">PRODUCTOS</h5>
                  <div className="alert alert-light" role="alert">
                    <table className="table">
                      <thead>
                        <tr>
                          <th scope="col">Producto</th>
                          <th scope="col">Precio</th>
                          <th scope="col">Cantidad</th>
                          <th scope="col">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {carrito.items.length > 0 ? (
                          carrito.items.map((item, idx) => (
                            <tr key={idx}>
                              <td>{item.nombre}</td>
                              <td>{item.precio.toFixed(2)} €</td>
                              <td>{item.cantidad}</td>
                              <td>{item.total.toFixed(2)} €</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="text-center">
                              No hay productos en el carrito.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="col-lg-3">
                <h2 className="card-title">Resumen Orden</h2>
                <ul className="list-group">
                  <li className="list-group-item">
                    <h5>Total: {Number(carrito.total).toFixed(2)} €</h5>
                  </li>
                  <li className="list-group-item">
                    <button
                      onClick={handleGenerarOrden}
                      className="btn btn-dark w-100"
                    >
                      Generar
                    </button>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ResumenOrden;
