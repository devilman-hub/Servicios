import React, { useState } from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [rol, setRol] = useState("usuario");

  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    const errores = {};

    // Validar nombre
    if (!nombre.trim()) errores.nombre = "El nombre es obligatorio";
    else if (nombre.trim().length < 3) errores.nombre = "El nombre debe tener al menos 3 caracteres";

    // Validar email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) errores.email = "El email es obligatorio";
    else if (!regexEmail.test(email)) errores.email = "El email no es válido";

    // Validar teléfono
    const regexTelefono = /^[0-9]{10}$/;
    if (!telefono.trim()) errores.telefono = "El teléfono es obligatorio";
    else if (!regexTelefono.test(telefono)) errores.telefono = "El teléfono debe tener 10 dígitos numéricos";

    // Validar contraseña
    if (!contraseña.trim()) errores.contraseña = "La contraseña es obligatoria";
    else if (contraseña.length < 6) errores.contraseña = "La contraseña debe tener al menos 6 caracteres";

    // Validar rol
    const rolesPermitidos = ["usuario", "tecnico", "admin"];
    if (!rolesPermitidos.includes(rol)) errores.rol = "Rol inválido";

    setErrores(errores);

    return Object.keys(errores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, telefono, contraseña, rol }),
});

      const data = await res.json();

      if (data.success) {
        alert(data.message || "Usuario registrado exitosamente");
        // Resetear formulario
        setNombre("");
        setEmail("");
        setTelefono("");
        setContraseña("");
        setRol("usuario");
        setErrores({});
      } else {
        alert(data.error || "Error al registrar usuario");
      }
    } catch (error) {
      console.error(error);
      alert("Error en la conexión con el servidor");
    }
  };

  return (
    <div className="registro-container">
      <Encabezado />
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        {errores.nombre && <p className="error">{errores.nombre}</p>}

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {errores.email && <p className="error">{errores.email}</p>}

        <label>Teléfono:</label>
        <input
          type="text"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
        />
        {errores.telefono && <p className="error">{errores.telefono}</p>}

        <label>Contraseña:</label>
        <input
          type="password"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          required
        />
        {errores.contraseña && <p className="error">{errores.contraseña}</p>}

        <label>Rol:</label>
        <select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="usuario">Cliente</option>
          <option value="tecnico">Técnico</option>
          <option value="admin">Administrador</option>
        </select>
        {errores.rol && <p className="error">{errores.rol}</p>}

        <button type="submit">Registrarse</button>
      </form>
      <Footer />
    </div>
  );
}
