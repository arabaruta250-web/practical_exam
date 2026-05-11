import express from "express";
import ServiceRecord from "../models/ServiceRecord.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const record = await ServiceRecord.create(req.body);
    res.status(201).json({ record });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to add record!", error: error.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const records = await ServiceRecord.find()
      .populate("carId")
      .populate("serviceId");
    res.status(200).json(records);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get record!", error: error.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const update = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    res.status(200).json(update);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to update record!", error: error.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await ServiceRecord.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted Successfully!" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to update record!", error: error.message });
  }
});

export default router;
