import { Router } from "express";
import { createRazorpayOrder, verifyRazorpayPayment } from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

// Allow guests or logged-in users to pay? Typically checkout supports guests too.
// If your checkout requires login, you can apply the protect middleware here.
// For now, making it public to match standard checkout flows, 
// but can be protected if desired.

router.post("/create-order", createRazorpayOrder);
router.post("/verify", verifyRazorpayPayment);

export default router;
