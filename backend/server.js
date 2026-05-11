import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import userRoutes from "./routes/UserRoutes.js"
import paymentRoutes from "./routes/PaymentRoutes.js"
import srRoutes from "./routes/ServiceRecordRoutes.js"
import serviceRoutes from "./routes/ServiceRoutes.js"
import carRoutes from "./routes/CarRoutes.js"

dotenv.config();

const app = express();

//Middlewares
app.use(cors());
app.use(express.json());

//DB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB connected!");
  })
  .catch((error) => {
    console.error("DB Connection error:", error);
  });

//Endpoints
app.use("/api/auth", userRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/servicerecords", srRoutes)
app.use("/api/cars", carRoutes)
app.use("/api/services", serviceRoutes)

  
app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
