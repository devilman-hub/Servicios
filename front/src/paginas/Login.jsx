import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function Login() {
  return (
    <div className="login-container">
      <Encabezado />
      <h2>Iniciar Sesión</h2>
      <form>
        <label>Email:</label>
        <input type="email" name="email" required />

        <label>Contraseña:</label>
        <input type="password" name="contraseña" required />

        <button type="submit">Ingresar</button>
      </form>
      <Footer />
    </div>
  );
}
