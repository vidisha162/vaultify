import express from "express";
import { body, validationResult } from "express-validator";
import Secret from "../models/Secret.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes are protected
router.use(protect);

// GET /api/secrets
router.get("/", async (req, res) => {
  try {
    const secrets = await Secret.find({ user: req.user._id }).sort({
      favorite: -1,
      createdAt: -1,
    });
    res.json(secrets);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/secrets
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("encrypted").notEmpty().withMessage("Encrypted value is required"),
    body("category")
      .optional()
      .isIn(["password", "api_key", "note", "card", "other"]),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { title, encrypted, category, website, username } = req.body;

    try {
      const secret = await Secret.create({
        user: req.user._id,
        title,
        encrypted,
        category: category || "password",
        website: website || "",
        username: username || "",
      });
      res.status(201).json(secret);
    } catch {
      res.status(500).json({ error: "Server error" });
    }
  }
);

// PUT /api/secrets/:id
router.put("/:id", async (req, res) => {
  try {
    const secret = await Secret.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!secret) return res.status(404).json({ error: "Secret not found" });

    const { title, encrypted, category, website, username, favorite } =
      req.body;

    if (title !== undefined) secret.title = title;
    if (encrypted !== undefined) secret.encrypted = encrypted;
    if (category !== undefined) secret.category = category;
    if (website !== undefined) secret.website = website;
    if (username !== undefined) secret.username = username;
    if (favorite !== undefined) secret.favorite = favorite;

    await secret.save();
    res.json(secret);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /api/secrets/:id
router.delete("/:id", async (req, res) => {
  try {
    const secret = await Secret.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!secret) return res.status(404).json({ error: "Secret not found" });
    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// PATCH /api/secrets/:id/favorite
router.patch("/:id/favorite", async (req, res) => {
  try {
    const secret = await Secret.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!secret) return res.status(404).json({ error: "Secret not found" });

    secret.favorite = !secret.favorite;
    await secret.save();
    res.json(secret);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;