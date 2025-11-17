import express from 'express';
// import authRoute from './authRoute.js';
import userRoute from './userRoute.js';
import adminRoutes from "./adminRoutes.js"
import blogRoutes from "./BlogRoutes.js";
import ipoRoutes from "./IPORoutes.js";
import ipoReportRoutes from "./IPOReportRoutes.js";
import eventTypeRoutes from "./EventTypeRoutes.js";

const router = express.Router();

router.get('/status', (req, res) => {
  res.json({
      status: 'ok',
      processEnv: process.env.NODE_ENV || 'not set',
      CURRENT_PROJECT: process.env.CURRENT_PROJECT,
    });
  });
  
  
  // router.use('/auth', authRoute); //add routes
  router.use('/user', userRoute)
  
  router.use("/admin", adminRoutes);
  router.use("/api/blogs", blogRoutes);
  router.use("/api/ipos", ipoRoutes)
  router.use("/api/ipo/reports", ipoReportRoutes)
  router.use("/api/eventtypes", eventTypeRoutes)


export default router;
