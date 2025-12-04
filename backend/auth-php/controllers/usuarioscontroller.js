import pool from "../db.js";
import bcrypt from "bcryptjs";

export async function registrarUsuario(req, res) {
  const { nombre, email, telefono, contraseña, rol } = req.body;
  try {
    const hash = await bcrypt.hash(contraseña, 10);
    await pool.query(
      "INSERT INTO usuario (nombre, email, telefono, contraseña, rol) VALUES (?, ?, ?, ?, ?)",
      [nombre, email, telefono, hash, rol]
    );
    res.json({ success: true, message: "Usuario registrado" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function listarUsuarios(req, res) {
  try {
    const [rows] = await pool.query("SELECT * FROM usuario WHERE rol='usuario'");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
