import express from "express";
import auth from "../middlewares/auth.js";
import Payment from "../models/Payment.js";


const router = express.Router();

router.post("/", auth, async (req, res) => {
    const payment=await Payment.find().populate("recordId")
    res.status(200).json(payment);
})

export default router;