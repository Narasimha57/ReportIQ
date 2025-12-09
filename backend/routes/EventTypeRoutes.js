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
router.get("/", getAllEvents); // Base path for frontend compatibility
router.get("/getallevents", getAllEvents);
router.get(
  "/geteventbyid/:id",
  validate(eventValidations.getEventByIdSchema),
  getEventById
);

// Create, Update, Delete (no auth for now)
router.post(
  "/",
  validate(eventValidations.createEventSchema),
  createEvent
);

router.post(
  "/createevent",
  validate(eventValidations.createEventSchema),
  createEvent
);

router.put(
  "/:id",
  validate(eventValidations.getEventByIdSchema),
  validate(eventValidations.updateEventSchema),
  updateEvent
);

router.put(
  "/updateevent/:id",
  validate(eventValidations.getEventByIdSchema),
  validate(eventValidations.updateEventSchema),
  updateEvent
);

router.delete(
  "/:id",
  validate(eventValidations.deleteEventSchema),
  deleteEvent
);

router.delete(
  "/delevent/:id",
  validate(eventValidations.deleteEventSchema),
  deleteEvent
);

export default router;

