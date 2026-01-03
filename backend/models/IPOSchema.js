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
      enum: ["Mainline", "SME"],
    },

    type: {
      type: String,
      required: true,
      enum: ["IPO-ongoing", "IPO-upcoming", "IPO-closed"],
    },

    openDate: {
      type: Date,
      required: true,
    },

    closeDate: {
      type: Date,
      required: true,
    },

    action: {
      type: String,
      required: false,
      default: "",
    },
    description: {
      type: String,
      required: false,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("IPO", ipoSchema);
