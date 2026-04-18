import express from "express";
import {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect); // All cart routes require authentication

router.route("/").get(getCart).post(addToCart).delete(clearCart);
router.route("/:productId").put(updateQuantity).delete(removeFromCart);

export default router;
