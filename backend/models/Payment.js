import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    paymentNumber: Number,
    amountPaid: String,
    paymentDate: { type: Date, default: Date.now },
    recordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceRecord",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
