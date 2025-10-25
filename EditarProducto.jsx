
// src/pages/admin/productos/EditarProducto.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../../components/admin/Header.jsx";
import Footer from "../../../components/admin/Footer.jsx";
import { api } from "../../../api/api.js";

function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [cantidad, setCantidad] = useState(0);
  const [precio, setPrecio] = useState(0);
  const [imagen, setImagen] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await api.get(`/productos/${id}`);
        const producto = res.data;
        setNombre(producto.nombre);
        setDescripcion(producto.descripcion);
        setCantidad(producto.stock);
        setPrecio(producto.precio);
      } catch (err) {
        console.error(err);
        alert("❌ Error cargando producto");
      }
    };
    fetchProducto();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("descripcion", descripcion);
    formData.append("stock", Number(cantidad));
    formData.append("precio", Number(precio));
    if (imagen) formData.append("imagenUrl", imagen);

    try {
      await api.put(`/productos/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Producto actualizado exitosamente!");
      navigate("/admin/productos");
    } catch (err) {
      console.error(err);
      alert("❌ Error actualizando producto");
    }
  };

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h1 className="mt-4 mb-3">
          Mi tienda <small>Productos</small>
        </h1>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">Home</li>
          <li className="breadcrumb-item active">Actualizar Producto</li>
        </ol>

        <h2>Actualizar Producto</h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {[
            { label: "Nombre", value: nombre, setValue: setNombre, type: "text" },
            { label: "Descripción", value: descripcion, setValue: setDescripcion, type: "textarea" },
            { label: "Cantidad", value: cantidad, setValue: setCantidad, type: "number" },
            { label: "Precio", value: precio, setValue: setPrecio, type: "number", step: "any" },
          ].map((field) => (
            <div className="form-group row mb-3" key={field.label}>
              <label className="col-sm-2 col-form-label">{field.label}:</label>
              <div className="col-sm-10">
                {field.type === "textarea" ? (
                  <textarea
                    className="form-control"
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    required
                  />
                ) : (
                  <input
                    type={field.type}
                    step={field.step}
                    className="form-control"
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    required
                  />
                )}
              </div>
            </div>
          ))}

          <div className="form-group row mb-3">
            <label className="col-sm-2 col-form-label">Imagen:</label>
            <div className="col-sm-10">
              <input
                type="file"
                className="form-control"
                onChange={(e) => setImagen(e.target.files[0])}
              />
            </div>
          </div>

          <div className="form-group row">
            <div className="col-sm-2">
              <button type="submit" className="btn btn-success">
                Guardar
              </button>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default EditarProducto;
