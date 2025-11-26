import express from "express";
import formidable from "formidable";
import fs from "fs";
import Blog from "../models/BlogSchemaModel.js";
import path from "path";

const router = express.Router();

// POST /api/blog  --> Admin upload
router.post("/createblog", async (req, res) => {
  try {
    const form = formidable({
      multiples: false,
      uploadDir: path.join(process.cwd(), "uploads"),
      keepExtensions: true
    });

    form.parse(req, async (err, fields, files) => {
      if (err) return res.status(500).json({ error: "Upload error", details: err });

      const { type, title, description, content } = fields;
      let logoUrl = null;

      if (files?.logo) {
        // formidable already wrote the file into uploadDir with a name
        // files.logo.filepath (formidable@2) gives the temp path; newFilename exists too
        const file = files.logo;
        // file.newFilename exists in formidable v2; file.filepath is the path
        // We'll use relative path for serving
        const savedPath = path.relative(process.cwd(), file.filepath).replace(/\\/g, "/");
        logoUrl = `/${savedPath}`;
      }

      const newBlog = new Blog({
        type,
        title,
        description,
        content,
        logoUrl
      });

      await newBlog.save();
      res.json({ message: "Uploaded", blog: newBlog });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/blog/:type  --> fetch reports by type
router.get("/:type", async (req, res) => {
  const { type } = req.params;
  const items = await Blog.find({ type }).sort({ date: -1 });
  res.json(items);
});

export default router;
