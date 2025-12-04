import express from "express";
import pool from "../db.js"; // corregido

const router = express.Router();

// Obtener todas las categorías
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM categoria");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
