//ServiceRecord(RecordNumber,SeviceDate)

import mongoose from "mongoose";

const srSchema = new mongoose.Schema(
  {
    recordNumber: Number,
    carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },
    serviceDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const ServiceRecord = mongoose.model("ServiceRecord", srSchema);

export default ServiceRecord;
