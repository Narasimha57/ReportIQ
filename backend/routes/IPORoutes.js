import express from "express";
import {
  createIPO,
  getAllIPOs,
  getIPOById,
  updateIPO,
  deleteIPO,
} from "../controllers/IPOController.js";

const router = express.Router();

router.post("/", createIPO);       // Create IPO  
router.get("/", getAllIPOs);       // Get all IPOs  
router.get("/:id", getIPOById);    // Get one IPO  
router.put("/:id", updateIPO);     // Update IPO  
router.delete("/:id", deleteIPO);  // Delete IPO  

export default router;
