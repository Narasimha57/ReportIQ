import express from "express";
import {
  createIPOReport,
  getAllIPOReports,
  getIPOReportById,
  updateIPOReport,
  deleteIPOReport
} from "../controllers/IPOReportController.js";

const router = express.Router();

router.post("/", createIPOReport);        // Create report
router.get("/", getAllIPOReports);        // Get all reports
router.get("/:id", getIPOReportById);     // Get single report
router.put("/:id", updateIPOReport);      // Update report
router.delete("/:id", deleteIPOReport);   // Delete report

export default router;
