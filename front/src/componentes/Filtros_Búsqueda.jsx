import React from "react";

export default function FiltroBusqueda() {
  return (
    <div className="filtro-busqueda">
      <h3>Filtrar por categoría</h3>
      <select className="filtro-select">
        <option value="fontaneria">Fontanería</option>
        <option value="electricidad">Electricidad</option>
        <option value="jardineria">Jardinería</option>
        <option value="limpieza">Limpieza</option>
      </select>
    </div>
  );
}

