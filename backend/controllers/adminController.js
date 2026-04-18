import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import Product from "../models/productModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
// ─────────────────────────────────────────────────────────────────────────────
export const getDashboardAnalytics = asyncHandler(async (req, res) => {
  const [totalOrders, totalUsers, totalProducts] = await Promise.all([
    Order.countDocuments(),
    User.countDocuments(),
    Product.countDocuments(),
  ]);

  // Calculate total revenue from all orders that aren't cancelled
  const orders = await Order.find({ orderStatus: { $ne: "cancelled" } });
  const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

  // Get most recent 5 orders
  const recentOrders = await Order.find({})
    .sort({ createdAt: -1 })
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      totalRevenue,
      totalOrders,
      totalUsers,
      totalProducts,
      recentOrders,
    },
  });
});
