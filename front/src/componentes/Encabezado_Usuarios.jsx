import React from "react";

export default function EncabezadoUsuarios() {
  return (
    <header className="encabezado-usuarios">
      <h1>Panel Usuario</h1>
      <nav>
        <a href="/perfil-usuario">Perfil</a>
        <a href="/logout">Cerrar sesión</a>
      </nav>
    </header>
  );
}

