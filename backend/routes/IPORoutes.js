import express from "express";
import {
  createIPO,
  getAllIPOs,
  getIPOById,
  updateIPO,
  deleteIPO,
} from "../controllers/IPOController.js";
import validate from "../middlewares/validate.js";
import ipoValidations from "../validations/ipoValidations.js";
import adminAuthentication from "../middlewares/adminAuthentication.js";

const router = express.Router();

// Public routes (Read operations)
router.get("/", getAllIPOs); // Base path for frontend compatibility
router.get("/getallipo", getAllIPOs);
router.get(
  "/getipobyid/:id",
  validate(ipoValidations.getIPOByIdSchema),
  getIPOById
);

// Create, Update, Delete (no auth for now)
router.post(
  "/",
  validate(ipoValidations.createIPOSchema),
  createIPO
);

router.post(
  "/createipo",
  validate(ipoValidations.createIPOSchema),
  createIPO
);

router.put(
  "/:id",
  validate(ipoValidations.getIPOByIdSchema),
  validate(ipoValidations.updateIPOSchema),
  updateIPO
);

router.put(
  "/updateipo/:id",
  validate(ipoValidations.getIPOByIdSchema),
  validate(ipoValidations.updateIPOSchema),
  updateIPO
);

router.delete(
  "/:id",
  validate(ipoValidations.deleteIPOSchema),
  deleteIPO
);

router.delete(
  "/delipo/:id",
  validate(ipoValidations.deleteIPOSchema),
  deleteIPO
);

export default router;

