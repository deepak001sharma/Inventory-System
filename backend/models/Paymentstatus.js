import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    enterpriseName: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    paymentType: {
      type: String,
      enum: ["Received", "Sent"],
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Overdue", "Paid"],
      default: "Pending",
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;