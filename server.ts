import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form (example)
  app.post("/api/contact", (req, res) => {
    console.log("Contact form submitted:", req.body);
    res.json({ status: "success", message: "We have received your message." });
  });

  // API Route for Booking (example)
  app.post("/api/booking", (req, res) => {
    console.log("Consultation booked:", req.body);
    res.json({ status: "success", message: "Consultation booked successfully." });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve built static files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Infisoft Server running at http://localhost:${PORT}`);
  });
}

startServer();
