import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  const todo = await Todo.create({ text: req.body.text });
  res.json(todo);
});

// READ
router.get("/", async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(todo);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
