import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function Registro() {
  return (
    <div className="registro-container">
      <Encabezado />
      <h2>Registro de Usuario</h2>
      <form>
        <label>Nombre:</label>
        <input type="text" name="nombre" required />

        <label>Email:</label>
        <input type="email" name="email" required />

        <label>Teléfono:</label>
        <input type="text" name="telefono" required />

        <label>Contraseña:</label>
        <input type="password" name="contraseña" required />

        <select name="rol">

          <option value="cliente">Cliente</option>
          <option value="tecnico">Técnico</option>
          <option value="administrador">Administrador</option>

        </select>
         

        <button type="submit">Registrarse</button>
      </form>
      <Footer />
    </div>
  );n
}
