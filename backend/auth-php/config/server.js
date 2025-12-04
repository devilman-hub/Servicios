import express from "express";
import cors from "cors";
import categoriasRoutes from "./routes/categorias.js";
import usuariosRoutes from "./routes/usuarios.js";
import tecnicosRoutes from "./routes/tecnicos.js";
import loginRoutes from "./routes/login.js";
import reseñasRoutes from "./routes/reseñas.js";


const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "10mb" }));

// Rutas
app.use("/api/categorias", categoriasRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/tecnicos", tecnicosRoutes);
app.use("/api/login", loginRoutes);
app.use("/api/reseñas", reseñasRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
