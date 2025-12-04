import React, { useEffect } from "react";
import Encabezado from "../componentes/Encabezado";
import { Link } from "react-router-dom";
import Footer from "../componentes/Footer";
import { useState } from "react";

const categories = [
    { name: "Fontanería", path: "fontaneria"},
    { name: "Electricidad", path: "electricidad"},
    { name: "Jardinería", path: "jardineria"},
    { name: "Limpieza", path: "limpieza"},
]

export default function Inicio(){
    return (

        <div className="inicio-container">
            <h1> Servicios de Técnicos a Domicilio. </h1>
            </div>


    )
}