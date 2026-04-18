import { Router } from "express";
import {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
} from "../controllers/productController.js";
import { validateFields } from "../middlewares/validateFields.js";
import upload from "../middlewares/upload.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = Router();

// ─── Public ───────────────────────────────────────────────────────────────
router.get("/", getProducts);
router.get("/:slug", getProductBySlug);

// ─── Private ──────────────────────────────────────────────────────────────
router.post("/:id/reviews", protect, createProductReview);

// ─── Admin ────────────────────────────────────────────────────────────────
// upload.single("image") — accepts a file field named "image"
// Falls back gracefully if no file is attached (imageUrls text field used instead)
router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  validateFields(["name", "description", "type", "price", "category"]),
  createProduct
);

router.put("/:id", protect, admin, upload.single("image"), updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

export default router;
