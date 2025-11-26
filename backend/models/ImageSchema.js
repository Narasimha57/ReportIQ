import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    imageId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    size: {
      type: Number,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Image", imageSchema);
