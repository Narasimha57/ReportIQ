import Blog from "../models/BlogSchemaModel.js";
import httpStatus from "http-status";
import ApiError from "../utils/APIError.js";
import mongoose from "mongoose";

/**
 * Helper function to check if a string is a valid MongoDB ObjectId
 */
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

/**
 * Create a new blog
 * @route POST /api/blogs
 */
export const createBlog = async (req, res, next) => {
  try {
    // Validate author_id is a valid ObjectId
   const authorId = req.admin?.userId || ""

   console.log(authorId)

   
    const blog = await Blog.create({...req.body, author_id: authorId });
    
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          messages.join(", "),
          "Validation Error"
        )
      );
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return next(
        new ApiError(
          httpStatus.CONFLICT,
          "A blog with this data already exists",
          "Duplicate Error"
        )
      );
    }

    next(error);
  }
};

/**
 * Get all blogs with pagination support
 * @route GET /api/blogs
 */
export const getAllBlogs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build query object
    const query = {};
    if (req.query.type) {
      query.type = req.query.type;
    }

    const [blogs, total] = await Promise.all([
      Blog.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Blog.countDocuments(query),
    ]);

    res.status(httpStatus.OK).json({
      success: true,
      data: blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single blog by ID
 * @route GET /api/blogs/:id
 */
export const getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid blog ID format",
        "Validation Error"
      );
    }

    const blog = await Blog.findById(id)
      .lean();

    if (!blog) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Blog not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    // Handle MongoDB CastError (invalid ObjectId)
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid blog ID format",
          "Validation Error"
        )
      );
    }

    next(error);
  }
};

/**
 * Update a blog by ID
 * @route PUT /api/blogs/:id
 */
export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid blog ID format",
        "Validation Error"
      );
    }

    // Validate author_id if provided
    if (req.body.author_id && !isValidObjectId(req.body.author_id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid author ID format",
        "Validation Error"
      );
    }

    // Prevent updating timestamps manually
    delete req.body.createdAt;
    delete req.body.updatedAt;

    const blog = await Blog.findByIdAndUpdate(
      id,
      { $set: req.body },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!blog) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Blog not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "Blog updated successfully",
      data: blog,
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          messages.join(", "),
          "Validation Error"
        )
      );
    }

    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid blog ID format",
          "Validation Error"
        )
      );
    }

    next(error);
  }
};

/**
 * Delete a blog by ID
 * @route DELETE /api/blogs/:id
 */
export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid blog ID format",
        "Validation Error"
      );
    }

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Blog not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "Blog deleted successfully",
      data: { id: blog._id },
    });
  } catch (error) {
    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid blog ID format",
          "Validation Error"
        )
      );
    }

    next(error);
  }
};

