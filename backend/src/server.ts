import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { memberRouter } from "./routes/memberRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: "*" }));
app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/members", memberRouter);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Start Server
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🚀 [Backend API] Server is running on http://localhost:${PORT}`);
    console.log(`📡 Endpoints:`);
    console.log(`   - GET http://localhost:${PORT}/health`);
    console.log(`   - GET http://localhost:${PORT}/api/members`);
    console.log(`   - GET http://localhost:${PORT}/api/members/:id`);
  });
}

export default app;
