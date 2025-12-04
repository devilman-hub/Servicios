import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Crear técnico
router.post("/", async (req, res) => {
  const { nombre, email, telefono, contraseña, categoria } = req.body;
  const hash = await bcrypt.hash(contraseña, 10);
  try {
    await pool.query(
      "INSERT INTO usuario (nombre, email, telefono, contraseña, rol, id_categoria) VALUES (?, ?, ?, ?, 'tecnico', ?)",
      [nombre, email, telefono, hash, categoria]
    );
    res.json({ success: true, message: "Técnico registrado" });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

// Obtener técnicos por categoría
router.get("/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM usuario WHERE rol='tecnico' AND id_categoria=?", [id_categoria]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error });
  }
});

export default router;
