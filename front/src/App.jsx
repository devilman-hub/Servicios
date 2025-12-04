import React from "react";
import { BrowserRoute as Router, Routes, Route } from "react-router-dom";
import Inicio from "./paginas/Inicio";
import Categoria from "./paginas/Categoria";
import Login from "./paginas/Login"
import Registro from "./paginas/Registro"
import RegistroTécnico from "./paginas/Registro_Técnico"
import PerfilUsuario from "./paginas/Perfil_Usuario"
import PerfilTécnico from "./paginas/Perfil_Técnico"
import NotFound from "./paginas/Not_Found"

function App(){

  return (

    <Router>

      <Routes>

        <Route path = "/" element = {<Inicio />} />
        <Route path = "/fontaneria" element = { <Categoria category = "fontaneria" /> } />
        <Route path = "/electricidad" element = { <Categoria category = "electricidad" /> } />
        <Route path = "/jardineria" element = { <Categoria category = "jardineria" /> } />
        <Route path = "/limpieza" element = { <Categoria category = "limpieza" /> } />

        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/registro-tecnico" element={<Registro_Técnico />} />
        <Route path="/perfil-usuario" element={<PerfilUsuario />} />
        <Route path="/perfil-tecnico" element={<PerfilTecnico />} />
        <Route path="*" element={<NotFound />} />


      </Routes>

    </Router>

  );
}

export default App;
