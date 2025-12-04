import React, { useState } from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function RegistroTecnico() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [categoria, setCategoria] = useState("Fontanería");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/tecnicos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, telefono, contraseña, categoria }),
      });
      const data = await res.json();
      alert(data.message || "Técnico registrado");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    
    <div className="registro-tecnico-container">
      <Encabezado />

      <h2>Registro de Técnico</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre:</label>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Teléfono:</label>
        <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
        <label>Contraseña:</label>
        <input type="password" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />
        <label>Categoría:</label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="Fontanería">Fontanería</option>
          <option value="Electricidad">Electricidad</option>
          <option value="Jardinería">Jardinería</option>
          <option value="Limpieza">Limpieza</option>
        </select>
        <button type="submit">Registrarse como Técnico</button>
      </form>
      <Footer />
    </div>
  );
}
