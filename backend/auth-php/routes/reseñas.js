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
    res.status(500).json({ success: false, error });
  }
});

// Obtener reseñas de un técnico
router.get("/:id_tecnico", async (req, res) => {
  const { id_tecnico } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM reseña WHERE id_tecnico = ?", [id_tecnico]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
