import React from "react";
import Encabezado from "../componentes/Encabezado";
import "../css/global.css";
import "../css/carrusel.css";
import "../css/encabezado.css";
import "../css/encabezado_admin.css";
import "../css/encabezado_usuarios.css";
import "../css/encabezado_tecnico.css";
import "../css/filtro_busqueda.css";
import "../css/footer.css";
import "../css/formu_reseñas.css";
import "../css/reseñas.css";
import Footer from "../componentes/Footer";

export default function Inicio() {
  return (
    <div className="inicio-container">
      <Encabezado />
      <h1>Servicios de Técnicos a Domicilio</h1>


      <Footer />
    </div>
  );
}