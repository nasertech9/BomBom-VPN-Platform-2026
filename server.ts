import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock VPN Locations
  const servers = [
    { id: "de-1", country: "Germany", city: "Frankfurt", code: "DE", load: 24, ping: 18, ip: "185.2.x.x" },
    { id: "us-1", country: "USA", city: "New York", code: "US", load: 45, ping: 85, ip: "69.162.x.x" },
    { id: "uk-1", country: "UK", city: "London", code: "GB", load: 12, ping: 22, ip: "31.13.x.x" },
    { id: "jp-1", country: "Japan", city: "Tokyo", code: "JP", load: 67, ping: 156, ip: "103.201.x.x" },
    { id: "sg-1", country: "Singapore", city: "Singapore", code: "SG", load: 31, ping: 120, ip: "139.59.x.x" },
    { id: "ch-1", country: "Switzerland", city: "Zurich", code: "CH", load: 8, ping: 25, ip: "179.43.x.x" },
  ];

  // API Routes
  app.get("/api/servers", (req, res) => {
    res.json(servers);
  });

  app.post("/api/auth/login", (req, res) => {
    // Mock login
    res.json({ token: "mock-jwt-token", user: { name: "BomBom User", tier: "Premium" } });
  });

  app.get("/api/usage", (req, res) => {
    res.json({
      daily: 1.25, // GB
      monthly: 42.8, // GB
      limit: 100 // GB
    });
  });

  // Socket.io for live telemetry
  io.on("connection", (socket) => {
    console.log("Client connected to telemetry");
    
    let isConnected = false;
    let telemetryInterval: NodeJS.Timeout;

    socket.on("vpn_connect", (data) => {
      isConnected = true;
      console.log(`VPN Connected to ${data.serverId}`);
      
      telemetryInterval = setInterval(() => {
        if (isConnected) {
          socket.emit("telemetry", {
            downSpeed: (Math.random() * 50 + 20).toFixed(2), // 20-70 Mbps
            upSpeed: (Math.random() * 15 + 5).toFixed(2),   // 5-20 Mbps
            ping: (Math.random() * 10 + 20).toFixed(0),     // 20-30 ms baseline
            jitter: (Math.random() * 2).toFixed(1),
          });
        }
      }, 1000);
    });

    socket.on("vpn_disconnect", () => {
      isConnected = false;
      clearInterval(telemetryInterval);
      console.log("VPN Disconnected");
    });

    socket.on("disconnect", () => {
      clearInterval(telemetryInterval);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`BomBomVPN Server running on http://localhost:${PORT}`);
  });
}

startServer();
