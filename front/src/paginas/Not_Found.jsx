import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function NotFound() {
  return (
    <div className="notfound-container">
      <Encabezado />
      <h2>404 - Página no encontrada</h2>
      <p>La página que buscas no existe.</p>
      <Footer />
    </div>
  );
}
