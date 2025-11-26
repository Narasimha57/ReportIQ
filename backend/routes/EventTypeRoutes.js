import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/EventTypeController.js";
import validate from "../middlewares/validate.js";
import eventValidations from "../validations/eventValidations.js";
import adminAuthentication from "../middlewares/adminAuthentication.js";

const router = express.Router();

// Public routes (Read operations)
router.get("/getallevents", getAllEvents);
router.get(
  "/geteventbyid/:id",
  validate(eventValidations.getEventByIdSchema),
  getEventById
);

// Protected routes (Mutation operations - require admin auth)
router.post(
  "/createevent",
  adminAuthentication,
  validate(eventValidations.createEventSchema),
  createEvent
);

router.put(
  "/updateevent/:id",
  adminAuthentication,
  validate(eventValidations.getEventByIdSchema),
  validate(eventValidations.updateEventSchema),
  updateEvent
);

router.delete(
  "/delevent/:id",
  adminAuthentication,
  validate(eventValidations.deleteEventSchema),
  deleteEvent
);

export default router;

