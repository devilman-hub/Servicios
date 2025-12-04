import React, { useState } from "react";

export default function FormuRegistro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contraseña, setContraseña] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, telefono, contraseña, rol: "usuario" }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Usuario registrado");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="formu-registro" onSubmit={handleSubmit}>
      <label>Nombre:</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />

      <label>Email:</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

      <label>Teléfono:</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />

      <label>Contraseña:</label>
      <input type="password" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />

      <button type="submit">Registrarse</button>
    </form>
  );
}
