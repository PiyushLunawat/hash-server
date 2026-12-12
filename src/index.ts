import cors from "cors";
import "dotenv/config";
import express from "express";
import { connectDB } from "./db.js";
import { requireApiKey } from "./middleware/auth.js";
import draftsRouter from "./routes/drafts.js";

const app = express();
const PORT = process.env.PORT ?? 5000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.APP_URL ?? "http://localhost:3000" }));
app.use(express.json());

// ── Routes ───────────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/drafts", requireApiKey, draftsRouter);

// ── Start ────────────────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) throw new Error("MONGO_URI is not set in environment");

await connectDB(MONGO_URI);
app.listen(PORT, () => console.log(`[server] running on http://localhost:${PORT}`));
