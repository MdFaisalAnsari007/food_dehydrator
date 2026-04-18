import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
} from "../controllers/orderController.js";
import { validateFields } from "../middlewares/validateFields.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = Router();

// Private
router.get("/myorders", protect, getMyOrders);

// Public
router.post(
  "/",
  validateFields([
    "customerName",
    "phone",
    "addressLine1",
    "city",
    "state",
    "pincode",
    "items",
    "totalAmount",
  ]),
  createOrder
);
router.get("/:id", getOrderById);

// Admin
router.get("/", protect, admin, getOrders);
router.put("/:id", protect, admin, updateOrderStatus);

export default router;
