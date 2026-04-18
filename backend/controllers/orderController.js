import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import jwt from "jsonwebtoken";

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create new order from checkout
// @route   POST /api/orders
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
export const createOrder = asyncHandler(async (req, res) => {
  const {
    customerName,
    phone,
    email,
    addressLine1,
    addressLine2,
    city,
    state,
    pincode,
    items,
    totalAmount,
    deliveryType,
    paymentMethod,
    razorpayOrderId,
    razorpayPaymentId,
    paymentStatus,
  } = req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error("Order must contain at least one item");
  }

  // Attempt to associate with logged-in user if token exists
  let userId = undefined;
  const token = req.cookies?.jwt;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      userId = decoded.userId;
    } catch (e) {
      // ignore invalid tokens, let it be a guest order
    }
  }

  const order = await Order.create({
    user: userId,
    customerName,
    phone,
    email: email || "",
    addressLine1,
    addressLine2: addressLine2 || "",
    city,
    state,
    pincode,
    items,
    totalAmount,
    deliveryType: deliveryType || "standard",
    paymentMethod: paymentMethod || "cod",
    razorpayOrderId,
    razorpayPaymentId,
    paymentStatus: paymentStatus || "pending",
    orderStatus: "pending",
  });

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: order,
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all orders
// @route   GET /api/orders
// @access  Admin (future: protected)
// ─────────────────────────────────────────────────────────────────────────────
export const getOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;

  const filter = {};
  if (status) filter.orderStatus = status;

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Order.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    count: orders.length,
    data: orders,
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Public (customer order tracking)
// ─────────────────────────────────────────────────────────────────────────────
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).lean();

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  res.status(200).json({ success: true, data: order });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Admin (future: protected)
// ─────────────────────────────────────────────────────────────────────────────
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = req.body;

  const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
  if (!validStatuses.includes(orderStatus)) {
    res.status(400);
    throw new Error(`Invalid status. Use: ${validStatuses.join(", ")}`);
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus },
    { new: true, runValidators: true }
  ).lean();

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  res.status(200).json({
    success: true,
    message: `Order status updated to "${orderStatus}"`,
    data: order,
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    data: orders,
  });
});
