import { Router } from "express";
import { DraftModel } from "../models/draft.model.js";

const router = Router();

// GET /api/drafts — list all drafts newest first
router.get("/", async (_req, res) => {
  try {
    const drafts = await DraftModel.find().sort({ updatedAt: -1 });
    res.json(drafts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch drafts" });
  }
});

// POST /api/drafts — create a new draft
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body as { title?: string; content?: string };
    const draft = await DraftModel.create({ title, content });
    res.status(201).json(draft);
  } catch (err) {
    res.status(500).json({ error: "Failed to create draft" });
  }
});

// PATCH /api/drafts/:id — update title / content
router.patch("/:id", async (req, res) => {
  try {
    const { title, content } = req.body as { title?: string; content?: string };
    const draft = await DraftModel.findByIdAndUpdate(
      req.params.id,
      { ...(title !== undefined && { title }), ...(content !== undefined && { content }) },
      { new: true },
    );
    if (!draft) { res.status(404).json({ error: "Draft not found" }); return; }
    res.json(draft);
  } catch (err) {
    res.status(500).json({ error: "Failed to update draft" });
  }
});

// DELETE /api/drafts/:id
router.delete("/:id", async (req, res) => {
  try {
    const draft = await DraftModel.findByIdAndDelete(req.params.id);
    if (!draft) { res.status(404).json({ error: "Draft not found" }); return; }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete draft" });
  }
});

export default router;
