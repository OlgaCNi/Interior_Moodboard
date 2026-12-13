import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import productItemRoutes from "./routes/productItemRoutes.js";
import moodboardRoutes from "./routes/moodboardRoutes.js";
import moodboardItemRoutes from "./routes/moodboardItemRoutes.js";
import inspirationRoutes from "./routes/inspirationRoutes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json({ limit: "25mb" }));

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/projects", productRoutes);
app.use("/api/products", productItemRoutes);
app.use("/api/projects", moodboardRoutes);
app.use("/api/moodboard", moodboardItemRoutes);
app.use("/api/inspiration", inspirationRoutes);

export default app;
