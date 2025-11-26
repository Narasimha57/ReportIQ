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
router.get("/getallipo", getAllIPOs);
router.get(
  "/getipobyid/:id",
  validate(ipoValidations.getIPOByIdSchema),
  getIPOById
);

// Protected routes (Mutation operations - require admin auth)
router.post(
  "/createipo",
  adminAuthentication,
  validate(ipoValidations.createIPOSchema),
  createIPO
);

router.put(
  "/updateipo/:id",
  adminAuthentication,
  validate(ipoValidations.getIPOByIdSchema),
  validate(ipoValidations.updateIPOSchema),
  updateIPO
);

router.delete(
  "/delipo/:id",
  adminAuthentication,
  validate(ipoValidations.deleteIPOSchema),
  deleteIPO
);

export default router;

