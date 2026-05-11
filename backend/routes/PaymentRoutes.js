import express from "express";
import Payment from "../models/Payment.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.status(201).json({payment});
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to add payment!", error: error.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const payments = await Payment.find().populate({
      path: "recordId",
      populate: [{ path: "carId" }, { path: "serviceId" }],
    });
    res.status(200).json(payments);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get payments!", error: error.message });
  }
});
export default router;
