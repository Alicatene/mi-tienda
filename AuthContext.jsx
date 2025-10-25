// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useCallback } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);

  // Cargar datos desde localStorage al iniciar
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("usuario");
      const storedToken = localStorage.getItem("token");
      if (storedUser && storedToken) {
        setUsuario(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (err) {
      console.error("Error cargando sesión desde localStorage:", err);
      localStorage.removeItem("usuario");
      localStorage.removeItem("token");
    }
  }, []);

  const login = useCallback((userData, tokenData) => {
    localStorage.setItem("usuario", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
    setUsuario(userData);
    setToken(tokenData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    setUsuario(null);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
