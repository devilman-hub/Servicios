import React, { useState } from "react";

export default function FormuLogin() {
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, contraseña }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Login exitoso");
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="formu-login" onSubmit={handleSubmit}>
      <label>Email:</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

      <label>Contraseña:</label>
      <input type="password" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />

      <button type="submit">Ingresar</button>
    </form>
  );
}
