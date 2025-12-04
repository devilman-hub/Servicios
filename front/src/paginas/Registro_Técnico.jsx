import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

export default function Registro_Técnico() {
  return (
    <div className="registro-tecnico-container">
      <Encabezado />
      <h2>Registro de Técnico</h2>
      <form>
        <label>Nombre:</label>
        <input type="text" name="nombre" required />

        <label>Email:</label>
        <input type="email" name="email" required />

        <label>Teléfono:</label>
        <input type="text" name="telefono" required />

        <label>Contraseña:</label>
        <input type="password" name="contraseña" required />

        <label>Categoría:</label>
        <select name="categoria" required>
          <option value="Fontanería">Fontanería</option>
          <option value="Electricidad">Electricidad</option>
          <option value="Jardinería">Jardinería</option>
          <option value="Limpieza">Limpieza</option>
        </select>

        <button type="submit">Registrarse como Técnico</button>
      </form>
      <Footer />
    </div>
  );
}
