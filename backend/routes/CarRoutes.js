import express from "express";
import Car from "../models/Car.js";
import  auth  from "../middlewares/auth.js";

const router= express.Router();

router.post("/", auth, async(req,res)=>{

    const car= await Car.create(req.body);
    res.status(201).json(car);
})

router.get("/", auth, async(req,res)=>{

    const cars= await Car.find();
    res.status(200).json(cars);
})

export default router;