import React from "react";
import "../css/encabezado.css";

// Si usas React Router, descomenta la siguiente línea y usa <Link> en lugar de <a>
// import { Link } from "react-router-dom";

export default function Encabezado() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <a href="/" className="header__logo">TechniNet</a>
        </div>

        <nav className="header__nav">
          {/* Con React Router:
            <Link to="/" className="header__link">Inicio</Link>
            <Link to="/login" className="header__link">Login</Link>
            <Link to="/registro" className="header__link">Registro</Link>
            <Link to="/registro-tecnico" className="header__link">Registro Técnico</Link>
          */}
          <a href="/" className="header__link">Inicio</a>
          <a href="/login" className="header__link">Login</a>
          <a href="/registro" className="header__link">Registro</a>
          <a href="/registro-tecnico" className="header__link">Registro Técnico</a>
        </nav>

        <div className="header__actions">
          <a href="/perfil-usuario" className="header__btn header__btn--outline">Perfil</a>
          <a href="/logout" className="header__btn">Cerrar sesión</a>
        </div>

        <button className="header__toggle" aria-label="Abrir menú">
          <span className="header__toggle-bar"></span>
          <span className="header__toggle-bar"></span>
          <span className="header__toggle-bar"></span>
        </button>
      </div>
    </header>
  );
}
