import express from 'express';
import {
  validateCoupon,
  applyCoupon,
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from '../controllers/couponController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/validate', validateCoupon);
router.post('/apply', applyCoupon);

// Admin routes
router.use(protect, admin);
router.route('/').get(getCoupons).post(createCoupon);
router.route('/:id').put(updateCoupon).delete(deleteCoupon);

export default router;
