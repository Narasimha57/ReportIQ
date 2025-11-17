import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/BlogController.js";

const router = express.Router();

router.post("/", createBlog);        // Create new blog
router.get("/", getAllBlogs);        // Get all blogs
router.get("/:id", getBlogById);     // Get one blog
router.put("/:id", updateBlog);      // Update blog
router.delete("/:id", deleteBlog);   // Delete blog

export default router;
