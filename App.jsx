
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// ✅ Páginas de Usuario
import HomeUsuario from './pages/usuario/Home.jsx';
import LoginUsuario from './pages/usuario/Login.jsx';
import Registro from './pages/usuario/Registro.jsx';
import Carrito from './pages/usuario/Carrito.jsx';
import Compras from './pages/usuario/Compras.jsx';
import DetalleCompra from './pages/usuario/DetalleCompra.jsx';
import ProductoHome from './pages/usuario/ProductoHome.jsx';
import ResumenOrden from './pages/usuario/ResumenOrden.jsx';

// ✅ Páginas de Admin
import DashboardAdmin from './pages/admin/Dashboard.jsx';
import DetalleOrden from './pages/admin/DetalleOrden.jsx';
import HomeAdmin from './pages/admin/Home.jsx';
import Ordenes from './pages/admin/Ordenes.jsx';
import Usuarios from './pages/admin/Usuarios.jsx';

// ✅ Productos Admin
import CrearProducto from './pages/admin/productos/CrearProducto.jsx';
import EditarProducto from './pages/admin/productos/EditarProducto.jsx';
import ListarProductos from './pages/admin/productos/ListarProductos.jsx';

function App() {
  // 🔐 Simulación de sesión (luego conectarás con tu sistema real)
  const sesionUsuario = false;
  const sesionAdmin = false;

  return (
    <Router>
      <Routes>

        {/* 🧑‍💻 Rutas de Usuario */}
        <Route path="/" element={<HomeUsuario />} />
        <Route path="/login" element={sesionUsuario ? <Navigate to="/" /> : <LoginUsuario />} />
        <Route path="/registro" element={sesionUsuario ? <Navigate to="/" /> : <Registro />} />
        <Route path="/carrito" element={sesionUsuario ? <Carrito /> : <Navigate to="/login" />} />
        <Route path="/compras" element={sesionUsuario ? <Compras /> : <Navigate to="/login" />} />
        <Route path="/detalle/:id" element={sesionUsuario ? <DetalleCompra /> : <Navigate to="/login" />} />
        <Route path="/productohome/:id" element={<ProductoHome />} />
        <Route path="/resumenorden" element={sesionUsuario ? <ResumenOrden /> : <Navigate to="/login" />} />

        {/* 🧑‍🔧 Rutas de Admin */}
        <Route path="/admin" element={sesionAdmin ? <HomeAdmin /> : <Navigate to="/login" />} />
        <Route path="/admin/dashboard" element={sesionAdmin ? <DashboardAdmin /> : <Navigate to="/login" />} />
        <Route path="/admin/ordenes" element={sesionAdmin ? <Ordenes /> : <Navigate to="/login" />} />
        <Route path="/admin/usuarios" element={sesionAdmin ? <Usuarios /> : <Navigate to="/login" />} />
        <Route path="/admin/detalleorden/:id" element={sesionAdmin ? <DetalleOrden /> : <Navigate to="/login" />} />

        {/* 🛒 Productos Admin */}
        <Route path="/admin/productos" element={sesionAdmin ? <ListarProductos /> : <Navigate to="/login" />} />
        <Route path="/admin/productos/crear" element={sesionAdmin ? <CrearProducto /> : <Navigate to="/login" />} />
        <Route path="/admin/productos/edit/:id" element={sesionAdmin ? <EditarProducto /> : <Navigate to="/login" />} />

        {/* 🚧 Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;

