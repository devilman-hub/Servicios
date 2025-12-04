// routes/register.js
import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Endpoint para registrar usuario
router.post("/", async (req, res) => {
  const { nombre, email, telefono, contraseña, rol } = req.body;

  if (!nombre || !email || !telefono || !contraseña || !rol) {
    return res.status(400).json({ success: false, message: "Todos los campos son obligatorios" });
  }

  try {
    // Verificar si el email ya existe
    const [existing] = await pool.query("SELECT * FROM usuario WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: "El email ya está registrado" });
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(contraseña, 10);

    // Insertar usuario
    await pool.query(
      "INSERT INTO usuario (nombre, email, telefono, contraseña, rol) VALUES (?, ?, ?, ?, ?)",
      [nombre, email, telefono, hash, rol]
    );

    res.json({ success: true, message: "Usuario registrado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error al registrar usuario" });
  }
});

export default router;
