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
    
    // Ensure upload directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const form = formidable({
      uploadDir: uploadDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB limit
      filter: function ({ mimetype }) {
        // Only accept image files
        return mimetype && mimetype.startsWith("image/");
      },
    });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        return res.status(400).json({ 
          error: "Error parsing form data",
          details: err.message 
        });
      }

      // Get the uploaded file (handle both single file and array)
      const uploadedFile = files.image ? (Array.isArray(files.image) ? files.image[0] : files.image) : null;

      if (!uploadedFile) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Generate UUID for the image
      const imageId = uuidv4();
      const fileExtension = path.extname(uploadedFile.originalFilename || uploadedFile.newFilename);
      const newFileName = `${imageId}${fileExtension}`;
      const newFilePath = path.join(uploadDir, newFileName);

      try {
        // Rename file to UUID-based name
        fs.renameSync(uploadedFile.filepath, newFilePath);

        // Save image metadata to database
        const imageRecord = await Image.create({
          imageId: imageId,
          originalName: uploadedFile.originalFilename || uploadedFile.newFilename,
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
      } catch (dbError) {
        // Clean up file if database save fails
        if (fs.existsSync(newFilePath)) {
          fs.unlinkSync(newFilePath);
        }
        throw dbError;
      }
    });
  } catch (error) {
    res.status(500).json({ 
      error: "Internal server error",
      details: error.message 
    });
  }
};

// Get image by ID controller
export const getImageById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find image metadata in database
    const imageRecord = await Image.findOne({ imageId: id });

    if (!imageRecord) {
      return res.status(404).json({ error: "Image not found" });
    }

    // Check if file exists
    if (!fs.existsSync(imageRecord.filePath)) {
      return res.status(404).json({ error: "Image file not found on server" });
    }

    // Set appropriate headers
    res.setHeader("Content-Type", imageRecord.mimeType);
    res.setHeader("Content-Length", imageRecord.size);
    res.setHeader("Content-Disposition", `inline; filename="${imageRecord.originalName}"`);

    // Stream the file
    const fileStream = fs.createReadStream(imageRecord.filePath);
    fileStream.pipe(res);
  } catch (error) {
    res.status(500).json({ 
      error: "Internal server error",
      details: error.message 
    });
  }
};