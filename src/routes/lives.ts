import { Router } from "express";
import { LiveLinkModel } from "../models/live.model.js";

const router = Router();

const MAX_SRC_LENGTH = 2048;

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > MAX_SRC_LENGTH) return false;
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

// GET /api/lives — saved links, most recently played first
router.get("/", async (_req, res) => {
  try {
    const links = await LiveLinkModel.find().sort({ updatedAt: -1 });
    res.json(links);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch links" });
  }
});

// POST /api/lives — save a link; if it already exists, move it to the top
router.post("/", async (req, res) => {
  try {
    const { src } = req.body as { src?: unknown };
    if (!isHttpUrl(src)) {
      res.status(400).json({ error: "src must be an http(s) URL" });
      return;
    }
    const link = await LiveLinkModel.findOneAndUpdate(
      { src },
      { $set: { src } }, // a write, so timestamps bump updatedAt
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
    res.status(201).json(link);
  } catch (err) {
    res.status(500).json({ error: "Failed to save link" });
  }
});

// DELETE /api/lives/:id
router.delete("/:id", async (req, res) => {
  try {
    const link = await LiveLinkModel.findByIdAndDelete(req.params.id);
    if (!link) { res.status(404).json({ error: "Link not found" }); return; }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete link" });
  }
});

export default router;
