import express from "express";
import adminRoutes from "./adminRoutes.js";
import blogRoutes from "./BlogRoutes.js";
import ipoRoutes from "./IPORoutes.js";
import ipoReportRoutes from "./IPOReportRoutes.js";
import eventTypeRoutes from "./EventTypeRoutes.js";
import uploadRoutes from "./upload.js";

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    processEnv: process.env.NODE_ENV || "not set",
    CURRENT_PROJECT: process.env.CURRENT_PROJECT,
  });
});



// admin routes
router.use("/admin", adminRoutes);

// blogs
router.use("/blogs", blogRoutes);

// IPO routes
router.use("/api/ipos", ipoRoutes);

// IPO reports
router.use("/api/ipo/reports", ipoReportRoutes);

// event types
router.use("/api/eventtypes", eventTypeRoutes);

// upload routes
router.use("/upload", uploadRoutes);

export default router;

