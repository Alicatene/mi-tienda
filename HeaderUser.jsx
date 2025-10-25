import React from "react";
import { Link } from "react-router-dom";

function HeaderUser() {
  const usuario = JSON.parse(localStorage.getItem("usuario")) || {};
  const nombreUsuario = usuario.nombre || "USER";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">Mi tienda</Link>

        <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Buscar"
            aria-label="Search"
            name="nombre"
            autoComplete="off"
          />
          <button className="btn btn-outline-success" type="submit">
            Buscar
          </button>
        </form>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarResponsive"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="navbarDropdownMenuLink"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                {nombreUsuario}
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdownMenuLink">
                <li><Link className="dropdown-item" to="/usuario/compras">Compras</Link></li>
                <li><Link className="dropdown-item" to="/carrito">Carrito</Link></li>
                <li><Link className="dropdown-item" to="/usuario/cerrar">Salir</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default HeaderUser;
