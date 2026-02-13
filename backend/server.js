import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import agentRoutes from "./routes/agentRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import notificationRoute from "./routes/notificationRoute.js";
import path from "path";
import http from "http";
import { Server } from "socket.io";

import { autoCreateJD } from "./config/initJD.js";

dotenv.config();
connectDB();

const app = express();

// ✅ CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

// ✅ Static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ✅ Routes
app.use("/api/candidates", candidateRoutes);
app.use("/api/agent", agentRoutes);
app.use("/api/chat", aiRoutes);
app.use("/api/notifications", notificationRoute);

// 🔥 Create HTTP server (IMPORTANT for socket)
const server = http.createServer(app);

// 🔥 Initialize Socket.io
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// 🔥 Socket connection
io.on("connection", (socket) => {
  console.log("Admin connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Admin disconnected:", socket.id);
  });
});

// 🚀 Start server
server.listen(5000, async () => {
  console.log("Server running on port 5000");
  await autoCreateJD();
});
