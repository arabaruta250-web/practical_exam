import express from "express";
import Service from "../models/Service.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(200).json({ service });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to add service!", error: error.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get services!", error: error.message });
  }
});

export default router;
