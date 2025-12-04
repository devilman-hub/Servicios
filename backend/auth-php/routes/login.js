import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", async (req, res) => {
  const { email, contraseña } = req.body;
  try {
    const [rows] = await pool.query("SELECT * FROM usuario WHERE email = ?", [email]);
    if (rows.length === 0) return res.json({ success: false, message: "Usuario no encontrado" });

    const usuario = rows[0];
    const match = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!match) return res.json({ success: false, message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: usuario.id_usuario, rol: usuario.rol }, "secreto", { expiresIn: "1h" });
    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
