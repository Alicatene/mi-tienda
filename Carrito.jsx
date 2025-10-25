
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/usuario/Header.jsx";
import HeaderUser from "../../components/usuario/HeaderUser.jsx";
import Footer from "../../components/usuario/Footer.jsx";
import { api } from "../../api/api.js";

function Carrito() {
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();

  // Cargar carrito del backend o localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogged(!!token);

    const fetchCart = async () => {
      try {
        if (token) {
          const res = await api.get("/cart", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCart(res.data.items || []);
        } else {
          const localCart = JSON.parse(localStorage.getItem("cart")) || [];
          setCart(localCart);
        }
      } catch (err) {
        console.error("Error al cargar el carrito:", err);
      }
    };
    fetchCart();
  }, []);

  // Recalcular subtotal cada vez que cambie el carrito
  useEffect(() => {
    const total = cart.reduce(
      (acc, item) => acc + (item.precio || item.producto?.precio) * item.cantidad,
      0
    );
    setSubtotal(total);
  }, [cart]);

  const handleRemove = async (id) => {
    const confirm = window.confirm("¿Seguro que deseas quitar este producto?");
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token");
      if (token) {
        await api.delete(`/cart/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(cart.filter((item) => item.id !== id && item.producto?.id !== id));
      } else {
        const updatedCart = cart.filter((item) => item.id !== id && item.producto?.id !== id);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
      }
      alert("Producto eliminado del carrito");
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el producto del carrito");
    }
  };

  const handleVerOrden = () => {
    if (cart.length === 0) return;
    navigate("/orden");
  };

  return (
    <div>
      {isLogged ? <HeaderUser /> : <Header />}

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi Tienda <small>Carrito</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item active">Carrito</li>
        </ol>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-lg-9">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Precio</th>
                      <th>Cantidad</th>
                      <th>Total</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.length > 0 ? (
                      cart.map((item) => {
                        const nombre = item.nombre || item.producto?.nombre;
                        const precio = item.precio || item.producto?.precio;
                        const id = item.id || item.producto?.id;
                        return (
                          <tr key={id}>
                            <td>{nombre}</td>
                            <td>{precio.toFixed(2)} €</td>
                            <td>{item.cantidad}</td>
                            <td>{(precio * item.cantidad).toFixed(2)} €</td>
                            <td>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleRemove(id)}
                              >
                                Quitar
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          Tu carrito está vacío
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="col-lg-3">
                <h2 className="card-title">SUBTOTAL</h2>
                <ul className="list-group">
                  <li className="list-group-item">
                    <h5>{subtotal.toFixed(2)} €</h5>
                  </li>
                  <button
                    onClick={handleVerOrden}
                    className="btn btn-dark mt-2"
                    disabled={cart.length === 0}
                  >
                    Ver Orden
                  </button>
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

export default Carrito;
