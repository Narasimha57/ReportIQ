import express from "express";
import {
  createIPOReport,
  getAllIPOReports,
  getIPOReportById,
  updateIPOReport,
  deleteIPOReport
} from "../controllers/IPOReportController.js";

const router = express.Router();

router.post("/createIporeport", createIPOReport);        // Create report
router.get("/getalliporeports", getAllIPOReports);        // Get all reports
router.get("/getiporeportbyid/:id", getIPOReportById);     // Get single report
router.put("/updateiporeport/:id", updateIPOReport);      // Update report
router.delete("/deliporeport/:id", deleteIPOReport);   // Delete report

export default router;
