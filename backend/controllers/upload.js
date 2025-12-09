import formidable from "formidable";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Image from "../models/ImageSchema.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Upload image controller
export const uploadImage = async (req, res) => {
  try {
    const uploadDir = path.join(__dirname, "..", "uploads", "images");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024,
      filter: ({ mimetype }) => mimetype && mimetype.startsWith("image/"),
    });
    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error("Form parse error:", err);
        return res
          .status(400)
          .json({ error: "Error parsing form data", details: err.message });
      }
      const uploadedFile = files.image
        ? Array.isArray(files.image)
          ? files.image[0]
          : files.image
        : null;
      if (!uploadedFile) {
        return res.status(400).json({ error: "No image file provided" });
      }
      const imageId = uuidv4();
      const ext = path.extname(
        uploadedFile.originalFilename || uploadedFile.newFilename
      );
      const newFileName = `${imageId}${ext}`;
      const newFilePath = path.join(uploadDir, newFileName);
      try {
        fs.renameSync(uploadedFile.filepath, newFilePath);
        const imageRecord = await Image.create({
          imageId,
          originalName:
            uploadedFile.originalFilename || uploadedFile.newFilename,
          mimeType: uploadedFile.mimetype,
          size: uploadedFile.size,
          filePath: newFilePath,
        });
        res.status(201).json({
          message: "Image uploaded successfully",
          imageId: imageRecord.imageId,
          originalName: imageRecord.originalName,
          size: imageRecord.size,
        });
      } catch (dbErr) {
        console.error("DB error during image save:", dbErr);
        if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
        res
          .status(500)
          .json({ error: "Failed to save image", details: dbErr.message });
      }
    });
  } catch (e) {
    console.error("Unexpected error in uploadImage:", e);
    res
      .status(500)
      .json({ error: "Internal server error", details: e.message });
  }
};

// Get image by ID controller
export const getImageById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching image ID:", id);
    const imageRecord = await Image.findOne({ imageId: id });
    if (!imageRecord) {
      return res.status(404).json({ error: "Image not found" });
    }
    if (!fs.existsSync(imageRecord.filePath)) {
      return res.status(404).json({ error: "Image file not found on server" });
    }
    // Set proper headers for image streaming
    res.setHeader("Content-Type", imageRecord.mimeType);
    res.setHeader("Content-Length", imageRecord.size);
    // Allow cross-origin requests (helps with CORS issues)
    res.setHeader("Access-Control-Allow-Origin", "*");
    const stream = fs.createReadStream(imageRecord.filePath);
    stream.pipe(res);
  } catch (err) {
    console.error("Error in getImageById:", err);
    res
      .status(500)
      .json({ error: "Internal server error", details: err.message });
  }
};
