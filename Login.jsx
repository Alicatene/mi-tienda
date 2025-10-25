import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext.jsx";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:3000/api/usuarios/login", {
        email,
        password,
      });

      if (response.data.success) {
        // Guardar usuario y token en el contexto
        login(response.data.usuario, response.data.token);

        // Redirigir según rol
        if (response.data.usuario.rol === "ADMIN") {
          navigate("/dashboard");
        } else {
          navigate("/");
        }
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      alert("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-gray-900 text-white fixed w-full z-10 top-0 shadow">
        <div className="container mx-auto flex justify-between items-center p-4">
          <Link to="/" className="text-xl font-bold">Spring eCommerce</Link>
          <ul className="flex space-x-4">
            <li>
              <Link to="/login" className="hover:text-gray-300">Login</Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container mx-auto mt-32 p-6">
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-8 border">
          <h2 className="text-2xl font-bold mb-6 text-center">Ingresar</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block mb-1 font-medium text-gray-700">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 font-medium text-gray-700">Contraseña:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 transition duration-200"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link to="/register" className="text-blue-600 hover:underline">
              ¿Aún no tienes cuenta? Regístrate aquí
            </Link>
          </div>
        </div>
      </div>

      <footer className="mt-auto bg-gray-900 text-white py-4 text-center">
        <p>© {new Date().getFullYear()} Spring eCommerce. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Login;
