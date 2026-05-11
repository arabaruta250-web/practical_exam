//Services(ServiceCode,ServiceName,ServicePrice)
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    serviceCode:String,
    serviceName: String,
    servicePrice: String,
  },
  {
    timestamps: true,
  },
);
const Service = mongoose.model("Service", serviceSchema);

export default Service;
