import express from "express";
import {
  uploadImage,
  getImageById,
} from "../controllers/upload.js";

const router = express.Router();

// Image upload and retrieval routes
router.post("/image", uploadImage);           // Upload image
router.get("/image/:id", getImageById);       // Get image by UUID

export default router;

