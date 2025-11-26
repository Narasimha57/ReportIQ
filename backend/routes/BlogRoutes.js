import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/BlogController.js";
import validate from "../middlewares/validate.js";
import blogValidations from "../validations/blogValidations.js";
import adminAuthentication from "../middlewares/adminAuthentication.js";

const router = express.Router();

// Create new blog with validation
router.post("/", validate(blogValidations.createBlogSchema), adminAuthentication, createBlog);

// Get all blogs (no validation needed for query params in this case)
router.get("/", getAllBlogs);

// Get single blog by ID with validation
router.get("/:id/id", validate(blogValidations.getBlogByIdSchema), getBlogById);

// Update blog with validation
router.put(
  "/:id",
  validate(blogValidations.getBlogByIdSchema),
  validate(blogValidations.updateBlogSchema),
  updateBlog
);

// Delete blog with validation
router.delete("/:id", validate(blogValidations.deleteBlogSchema), deleteBlog);

export default router;

