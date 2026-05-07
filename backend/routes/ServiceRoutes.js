                import express from "express";
                import Service from "../models/Service.js";
                import auth from "../middlewares/auth.js";

                const router = express.Router();

                router.post("/",auth,async (req,res) =>{
                    const service = await Service.create(req.body);
                    res.status(200).json(service)
                })
                router.get("/", auth, async (req,res) =>{
                    const services = await Service.find();
                    res.status(200).json(services);
                })
                export default router;      