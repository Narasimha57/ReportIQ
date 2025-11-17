import express from "express";
import {
  adminSignup,
  adminLogin,
  getAllAdmins,
  getAdminById,
  updateAdmin,
  deleteAdmin,
} from "../controllers/adminController.js";

import adminAuthentication from "../middlewares/adminAuthentication.js";

const router = express.Router();

// Public Routes
router.post("/signup", adminSignup);
router.post("/login", adminLogin);

// Protected Routes
// router.get("/", adminAuthentication, getAllAdmins);
// router.get("/:id", adminAuthentication, getAdminById);
// router.put("/:id", adminAuthentication, updateAdmin);
// router.delete("/:id", adminAuthentication, deleteAdmin);

export default router;
