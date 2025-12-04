import express from "express";
import pool from "../db.js";

const router = express.Router();

// Crear reseña
router.post("/", async (req, res) => {
  const { id_usuario, id_tecnico, mensaje } = req.body;
  try {
    await pool.query(
      "INSERT INTO reseña (id_usuario, id_tecnico, mensaje) VALUES (?, ?, ?)",
      [id_usuario, id_tecnico, mensaje]
    );
    res.json({ success: true, message: "Reseña creada" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Obtener reseñas de un técnico
router.get("/:id_tecnico", async (req, res) => {
  const { id_tecnico } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT r.*, u.nombre AS nombre_usuario FROM reseña r JOIN usuario u ON r.id_usuario = u.id_usuario WHERE r.id_tecnico = ?",
      [id_tecnico]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
