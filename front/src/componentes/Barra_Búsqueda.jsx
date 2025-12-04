import React from "react";

export default function BarraBusqueda() {
  return (
    <div className="barra-busqueda">
      <input type="text" placeholder="Buscar técnicos o servicios..." className="barra-input" />
      <button className="barra-btn">Buscar</button>
    </div>
  );
}

