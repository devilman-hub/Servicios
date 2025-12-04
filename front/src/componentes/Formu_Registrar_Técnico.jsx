import React, { useState } from "react";

export default function FormuRegistrarTecnico() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/tecnicos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, telefono, contraseña, rol: "tecnico", categoria }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Técnico registrado");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="formu-registrar-tecnico" onSubmit={handleSubmit}>
      <label>Nombre:</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />

      <label>Email:</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

      <label>Teléfono:</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />

      <label>Contraseña:</label>
      <input type="password" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />

      <label>Categoría:</label>
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)} required>
        <option value="">Seleccione...</option>
        <option value="Fontanería">Fontanería</option>
        <option value="Electricidad">Electricidad</option>
        <option value="Jardinería">Jardinería</option>
        <option value="Limpieza">Limpieza</option>
      </select>

      <button type="submit">Registrarse</button>
    </form>
  );
}
