import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

function PrivateRoute({ children, adminOnly = false }) {
  const { usuario } = useContext(AuthContext);

  if (!usuario) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && usuario.rol !== "ADMIN") {
    return <Navigate to="/" />;
  }

  return children;
}

export default PrivateRoute;
