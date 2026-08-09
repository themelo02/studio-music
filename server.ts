import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // API Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Melo Music Record - Som do Gueto" });
  });

  // Simulated backend API routes for tracks, beats, news, external artists
  let store = {
    downloadsCount: 14200,
    totalSalesBrl: 28500,
  };

  app.get("/api/stats", (_req, res) => {
    res.json(store);
  });

  app.post("/api/stats/download", (_req, res) => {
    store.downloadsCount += 1;
    res.json({ success: true, downloadsCount: store.downloadsCount });
  });

  app.post("/api/stats/sale", (req, res) => {
    const { amount } = req.body;
    if (amount) store.totalSalesBrl += Number(amount);
    res.json({ success: true, totalSalesBrl: store.totalSalesBrl });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Melo Music Record] Server running on http://localhost:${PORT}`);
  });
}

startServer();
