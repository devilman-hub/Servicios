import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function PerfilUsuario() {
  return (
    <div className="perfil-usuario-container">
      <Encabezado />
      <h2>Perfil de Usuario</h2>
      <p>Nombre: Ejemplo Usuario</p>
      <p>Email: usuario@correo.com</p>
      <p>Teléfono: 300-000-0000</p>
      <h3>Reseñas realizadas:</h3>
      <ul>
        <li>Excelente servicio de Fontanería</li>
        <li>Muy puntual en Electricidad</li>
      </ul>
      <Footer />
    </div>
  );
}
