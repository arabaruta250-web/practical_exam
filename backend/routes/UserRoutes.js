import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    res.status(201).json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create user!", error: error.message });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User Not Found!" });
    const isMatch = bcrypt.compare(user.password, password);
    if (!isMatch)
      return res.status(403).json({ message: "Passowrd is not match!" });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "6d",
    });
    res.status(200).json({ message: "Logged in!", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/users", auth, async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get users!", error: error.message });
  }
});

export default router;
