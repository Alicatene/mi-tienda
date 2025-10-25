import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/usuario/Header.jsx";
import HeaderUser from "../../components/usuario/HeaderUser.jsx";
import Footer from "../../components/usuario/Footer.jsx";
import { api } from "../../api/api.js";

function Home() {
  const [productos, setProductos] = useState([]);
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();

  // ✅ Cargar productos y verificar sesión
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogged(!!token);

    const fetchProductos = async () => {
      try {
        const res = await api.get("/productos");
        setProductos(res.data || []);
      } catch (err) {
        console.error("Error al obtener los productos:", err);
      }
    };

    fetchProductos();
  }, [navigate]);

  return (
    <div>
      {isLogged ? <HeaderUser /> : <Header />}

      <div className="container mt-5">
        {/* Jumbotron */}
        <header className="jumbotron my-4 bg-light p-5 rounded text-center shadow-sm">
          <h1 className="display-5 fw-bold text-primary">
            Bienvenido a Mi Tienda React
          </h1>
          <p className="lead">Tu tienda de productos en línea</p>
        </header>

        {/* Productos */}
        <div className="row text-center">
          {productos.length > 0 ? (
            productos.map((producto) => (
              <div key={producto.id} className="col-lg-3 col-md-6 mb-4">
                <div className="card h-100 shadow-sm">
                  <img
                    className="card-img-top"
                    src={
                      producto.imagen
                        ? `/images/${producto.imagen}`
                        : "/images/no-image.png"
                    }
                    alt={producto.nombre}
                    style={{
                      height: "200px",
                      objectFit: "cover",
                    }}
                  />
                  <div className="card-body">
                    <p className="card-text fw-semibold">{producto.nombre}</p>
                  </div>
                  <div className="card-footer">
                    <Link
                      to={`/producto/${producto.id}`}
                      className="btn btn-success w-100"
                    >
                      Ver producto
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted">No hay productos disponibles.</p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
