import express from "express";
import {
  createIPO,
  getAllIPOs,
  getIPOById,
  updateIPO,
  deleteIPO,
} from "../controllers/IPOController.js";

const router = express.Router();

router.post("/createipo", createIPO);       // Create IPO  
router.get("/getallipo", getAllIPOs);       // Get all IPOs  
router.get("/getipobyid/:id", getIPOById);    // Get one IPO  
router.put("/updateipo/:id", updateIPO);     // Update IPO  
router.delete("/delipo/:id", deleteIPO);  // Delete IPO  

export default router;
