import express from "express";
import ServiceRecord from "../models/ServiceRecord.js";
import auth from "../middlewares/auth.js";

const router= express.Router();

router.post("/", auth, async(req,res)=>{
    const ServiceRecord= await ServiceRecord.find().populate("carId").populate("serviceId");
    res.status(200).json(ServiceRecord);
})

router.get("/", auth, async(req,res)=>{
    const records = ServiceRecord.find()
    .populate("carId")
    .populate("serviceId");
    res.status(200).json(records);
})
router.put("/:id", auth, async(req,res)=>{
    await ServiceRecord.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.status(200).json({message:"record updated"});
})
router.delete("/:id", auth, async(req,res)=>{
    await ServiceRecord.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"record deleted"});
})

export default router;