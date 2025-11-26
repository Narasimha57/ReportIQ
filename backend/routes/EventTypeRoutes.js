import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/EventTypeController.js";

const router = express.Router();

router.post("/createevent", createEvent);         // Create event
router.get("/getallevents", getAllEvents);         // Get all events
router.get("/geteventbyid/:id", getEventById);      // Get event by ID
router.put("/updateevent/:id", updateEvent);       // Update event
router.delete("/delevent/:id", deleteEvent);    // Delete event

export default router;
