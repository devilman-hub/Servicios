import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "./paginas/Inicio";
import Categoria from "./paginas/Categoria";
import Login from "./paginas/Login";
import Registro from "./paginas/Registro";
import RegistroTecnico from "./paginas/Registro_Tecnico";
import PerfilUsuario from "./paginas/Perfil_Usuario";
import PerfilTecnico from "./paginas/Perfil_Tecnico";
import NotFound from "./paginas/Not_Found";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/fontaneria" element={<Categoria categoria="Fontanería" />} />
        <Route path="/electricidad" element={<Categoria categoria="Electricidad" />} />
        <Route path="/jardineria" element={<Categoria categoria="Jardinería" />} />
        <Route path="/limpieza" element={<Categoria categoria="Limpieza" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/registro-tecnico" element={<RegistroTecnico />} />
        <Route path="/perfil-usuario" element={<PerfilUsuario />} />
        <Route path="/perfil-tecnico" element={<PerfilTecnico />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
