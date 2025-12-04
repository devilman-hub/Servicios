import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Crear técnico
router.post("/", async (req, res) => {
  const { nombre, email, telefono, contraseña, categoria } = req.body;
  try {
    const hash = await bcrypt.hash(contraseña, 10);
    await pool.query(
      "INSERT INTO usuario (nombre, email, telefono, contraseña, rol, id_categoria) VALUES (?, ?, ?, ?, 'tecnico', ?)",
      [nombre, email, telefono, hash, categoria]
    );
    res.json({ success: true, message: "Técnico registrado" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Obtener técnicos por categoría
router.get("/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT u.*, c.nombre_categoria FROM usuario u LEFT JOIN categoria c ON u.id_categoria = c.id_categoria WHERE u.rol='tecnico' AND u.id_categoria=?",
      [id_categoria]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;


