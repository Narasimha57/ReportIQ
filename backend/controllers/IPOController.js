import IPO from "../models/IPOSchema.js";
import httpStatus from "http-status";
import ApiError from "../utils/APIError.js";
import mongoose from "mongoose";

/**
 * Helper function to check if a string is a valid MongoDB ObjectId
 */
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// CREATE IPO
export const createIPO = async (req, res, next) => {
  try {
    const ipo = await IPO.create(req.body);
    
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "IPO created successfully",
      data: ipo,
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
    next(error);
  }
};

// GET ALL IPOs
export const getAllIPOs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [ipos, total] = await Promise.all([
      IPO.find()
        .sort({ openDate: -1 }) // Sort by open date descending (newest first)
        .skip(skip)
        .limit(limit)
        .lean(),
      IPO.countDocuments(),
    ]);

    res.status(httpStatus.OK).json({
      success: true,
      data: ipos,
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

// GET IPO BY ID
export const getIPOById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid IPO ID format",
        "Validation Error"
      );
    }

    const ipo = await IPO.findById(id).lean();

    if (!ipo) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "IPO not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      data: ipo,
    });
  } catch (error) {
    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid IPO ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

// UPDATE IPO
export const updateIPO = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid IPO ID format",
        "Validation Error"
      );
    }

    // Prevent updating timestamps manually
    delete req.body.createdAt;
    delete req.body.updatedAt;

    const ipo = await IPO.findByIdAndUpdate(
      id,
      { $set: req.body },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ipo) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "IPO not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "IPO updated successfully",
      data: ipo,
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
          "Invalid IPO ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

// DELETE IPO
export const deleteIPO = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid IPO ID format",
        "Validation Error"
      );
    }

    const ipo = await IPO.findByIdAndDelete(id);

    if (!ipo) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "IPO not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "IPO deleted successfully",
      data: { id: ipo._id },
    });
  } catch (error) {
    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid IPO ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

