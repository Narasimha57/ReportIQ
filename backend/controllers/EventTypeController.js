import Event from "../models/EventSchemaModel.js";
import httpStatus from "http-status";
import ApiError from "../utils/APIError.js";
import mongoose from "mongoose";

/**
 * Helper function to check if a string is a valid MongoDB ObjectId
 */
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// CREATE EVENT
export const createEvent = async (req, res, next) => {
  try {
    const event = await Event.create(req.body);
    
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "Event created successfully",
      data: event,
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

// GET ALL EVENTS
export const getAllEvents = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [events, total] = await Promise.all([
      Event.find()
        .sort({ eventDate: -1 }) // Sort by event date descending
        .skip(skip)
        .limit(limit)
        .lean(),
      Event.countDocuments(),
    ]);

    res.status(httpStatus.OK).json({
      success: true,
      data: events,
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

// GET EVENT BY ID
export const getEventById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid event ID format",
        "Validation Error"
      );
    }

    const event = await Event.findById(id).lean();

    if (!event) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Event not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      data: event,
    });
  } catch (error) {
    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid event ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

// UPDATE EVENT
export const updateEvent = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid event ID format",
        "Validation Error"
      );
    }

    // Prevent updating timestamps manually
    delete req.body.createdAt;
    delete req.body.updatedAt;

    const event = await Event.findByIdAndUpdate(
      id,
      { $set: req.body },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!event) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Event not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "Event updated successfully",
      data: event,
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
          "Invalid event ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

// DELETE EVENT
export const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid event ID format",
        "Validation Error"
      );
    }

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      throw new ApiError(
        httpStatus.NOT_FOUND,
        "Event not found",
        "Not Found Error"
      );
    }

    res.status(httpStatus.OK).json({
      success: true,
      message: "Event deleted successfully",
      data: { id: event._id },
    });
  } catch (error) {
    // Handle MongoDB CastError
    if (error.name === "CastError") {
      return next(
        new ApiError(
          httpStatus.BAD_REQUEST,
          "Invalid event ID format",
          "Validation Error"
        )
      );
    }
    next(error);
  }
};

