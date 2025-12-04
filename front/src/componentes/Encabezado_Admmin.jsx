import React from "react";

export default function EncabezadoAdmin() {
  return (
    <header className="encabezado-admin">
      <h1>Panel Administrador</h1>
      <nav>
        <a href="/usuarios">Usuarios</a>
        <a href="/tecnicos">Técnicos</a>
        <a href="/categorias">Categorías</a>
      </nav>
    </header>
  );
}
