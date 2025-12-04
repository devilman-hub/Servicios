import React from "react";
import "../css/barra_busqueda.css"

export default function BarraBusqueda() {
  return (
    <div className="barra-busqueda">
      <input type="search" placeholder="Buscar técnicos o servicios..." className="barra-input" />
      <button className="barra-btn">Buscar</button>
    </div>
  );
}

