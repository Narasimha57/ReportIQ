import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    // Report type selected by admin
    type: {
      type: String,
      required: true,
      enum: ["financial", "board-meeting", "company"],
    },

    // Report Title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Report short description
    description: {
      type: String,
      required: true,
    },

    // Full detailed content (HTML or text)
    content: {
      type: String,
      default: "",
    },

    // Uploaded image path (jpg, jpeg, png)
    logoUrl: {
      type: String, // e.g., "/uploads/abc123.png"
      required: false,
    },

    // Auto timestamp
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
