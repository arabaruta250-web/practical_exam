import express from "express";
import Car from "../models/Car.js";
import auth from "../middlewares/auth.js";


const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json({car});
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to add car!", error: error.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get cars!", error: error.message });
  }
});
export default router;
