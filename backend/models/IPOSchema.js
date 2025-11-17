import mongoose from "mongoose";

const ipoSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Mainline", "SME", "Others"], // optional: you can adjust
    },

    type: {
      type: String,
      required: true,
      enum: ["IPO-upcoming", "IPO-ongoing", "IPO-closed"], // optional
    },

    openDate: {
      type: Date,
      required: true,
    },

    closeDate: {
      type: Date,
      required: true,
    },

    details: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("IPO", ipoSchema);
