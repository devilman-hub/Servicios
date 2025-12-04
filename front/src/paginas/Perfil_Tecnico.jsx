import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function Perfil_Tecnico() {
  return (
    <div className="perfil-tecnico-container">
      <Encabezado />
      <h2>Perfil del Técnico</h2>
      <p>Nombre: Ejemplo Técnico</p>
      <p>Email: tecnico@correo.com</p>
      <p>Teléfono: 310-000-0000</p>
      <p>Categoría: Electricidad</p>
      <h3>Reseñas recibidas:</h3>
      <ul>
        <li>Muy profesional y rápido</li>
        <li>Buen trato y excelente trabajo</li>
      </ul>
      <Footer />
    </div>
  );
}