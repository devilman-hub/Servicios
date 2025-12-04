import React from "react";
import Encabezado from "../componentes/Encabezado";
import Footer from "../componentes/Footer";

const tecnicosData = {
  "Fontanería": [
    { nombre: "Carlos Pérez", experiencia: "10 años", contacto: "300-111-2222" },
    { nombre: "Ana Gómez", experiencia: "5 años", contacto: "300-333-4444" },
    { nombre: "Luis Torres", experiencia: "8 años", contacto: "300-555-6666" },
  ],
  "Electricidad": [
    { nombre: "Marta Díaz", experiencia: "12 años", contacto: "310-111-2222" },
    { nombre: "Juan López", experiencia: "7 años", contacto: "310-333-4444" },
    { nombre: "Pedro Ramírez", experiencia: "9 años", contacto: "310-555-6666" },
  ],
  "Jardinería": [
    { nombre: "Sofía Herrera", experiencia: "6 años", contacto: "320-111-2222" },
    { nombre: "Diego Castro", experiencia: "4 años", contacto: "320-333-4444" },
    { nombre: "Camila Rojas", experiencia: "5 años", contacto: "320-555-6666" },
  ],
  "Limpieza": [
    { nombre: "Laura Martínez", experiencia: "3 años", contacto: "350-111-2222" },
    { nombre: "Andrés Suárez", experiencia: "6 años", contacto: "350-333-4444" },
    { nombre: "Paola Jiménez", experiencia: "4 años", contacto: "350-555-6666" },
  ],
};

export default function Categoria({ categoria }) {
  const tecnicos = tecnicosData[categoria] || [];

  return (
    <div className="categoria-container">
      <Encabezado />
      <h2>Técnicos de {categoria}</h2>
      <ul className="lista-tecnicos">
        {tecnicos.map((t, i) => (
          <li key={i} className="tecnico-card">
            <strong>{t.nombre}</strong> - Experiencia: {t.experiencia} - 📞 {t.contacto}
          </li>
        ))}
      </ul>
      <Footer />
    </div>
  );
}
