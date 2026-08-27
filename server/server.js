import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL?.split(",").map((item) => item.trim()) || true
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task and Team Management API is running." });
});

// Authentication routes
app.use("/api", authRoutes);

// Task routes
app.use("/api/tasks", taskRoutes);

// User routes
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});