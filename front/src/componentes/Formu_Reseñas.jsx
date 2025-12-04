import React, { useState } from "react";

export default function FormuReseñas() {
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert(`Reseña enviada: ${mensaje}`);
    setMensaje("");
  };

  return (
    <form className="formu-reseñas" onSubmit={handleSubmit}>
      <label>Mensaje:</label>
      <textarea value={mensaje} onChange={(e) => setMensaje(e.target.value)} required></textarea>
      <button type="submit">Enviar Reseña</button>
    </form>
  );
}

