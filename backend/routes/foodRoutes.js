import express from "express";
import Food from "../models/Food.js";

const router = express.Router();

// Get all food posts
router.get("/", async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});

// Add new food post
router.post("/", async (req, res) => {
  const food = new Food(req.body);
  await food.save();
  res.json(food);
});

export default router;
