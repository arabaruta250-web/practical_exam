import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    plateNumber: String,
    type: String,
    model: String,
    manufacturingYear: String,
    driverPhone: String,
    mechanicName: String,
  },
  {
    timestamps: true,
  },
);

const Car = mongoose.model("Car", carSchema);

export default Car;
