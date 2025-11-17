import mongoose from "mongoose";

const ipoReportSchema = new mongoose.Schema(
  {
    ipo_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "IPO",
      required: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    companyLogo: {
      type: String,
      required: true,
    },

    reportTitle: {
      type: String,
      required: true,
      trim: true,
    },

    reportDate: {
      type: Date,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("IPOReport", ipoReportSchema);
