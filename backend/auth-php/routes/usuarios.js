import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Crear usuario
router.post("/", async (req, res) => {
  const { nombre, email, telefono, contraseña, rol = "usuario" } = req.body;
  try {
    const hash = await bcrypt.hash(contraseña, 10);
    await pool.query(
      "INSERT INTO usuario (nombre, email, telefono, contraseña, rol) VALUES (?, ?, ?, ?, ?)",
      [nombre, email, telefono, hash, rol]
    );
    res.status(201).json({ success: true, message: "Usuario registrado" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Obtener todos los usuarios
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuario WHERE rol='usuario'");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
