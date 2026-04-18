import { Router } from "express";
import { getDashboardAnalytics } from "../controllers/adminController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/analytics", protect, admin, getDashboardAnalytics);

export default router;
