import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import db from "./database/db.js";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json()); // for parsing JSON bodies

// ✅ Test route (for browser testing)
app.get("/", (req, res) => {
  res.send("🚀 Backend server is running successfully!");
});

// ✅ API routes
app.use("/api/auth", authRoutes);

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
