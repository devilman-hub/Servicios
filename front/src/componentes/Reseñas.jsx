import React from "react";

export default function Reseñas() {
  const reseñas = [
    { usuario: "Laura", mensaje: "Excelente servicio de fontanería." },
    { usuario: "Carlos", mensaje: "Muy puntual y profesional." },
  ];

  return (
    <div className="reseñas">
      <h3>Reseñas</h3>
      <ul>
        {reseñas.map((r, i) => (
          <li key={i} className="reseña-item">
            <strong>{r.usuario}:</strong> {r.mensaje}
          </li>
        ))}
      </ul>
    </div>
  );
}
