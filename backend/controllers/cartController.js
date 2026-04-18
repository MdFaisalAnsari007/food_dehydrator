import Cart from "../models/cartModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private (User only)
export const getCart = asyncHandler(async (req, res) => {
  if (req.user.role === "admin") {
    res.status(403);
    throw new Error("Admins cannot use the cart system.");
  }

  let cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    // Return empty state if cart doesn't exist yet
    cart = { items: [] };
  }

  res.status(200).json(cart);
});

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private (User only)
export const addToCart = asyncHandler(async (req, res) => {
  if (req.user.role === "admin") {
    res.status(403);
    throw new Error("Admins cannot use the cart system.");
  }

  const { productId, name, price, quantity = 1, image, type, slug } = req.body;

  let cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      userId: req.user._id,
      items: [{ productId, name, price, quantity, image, type, slug }],
    });
  } else {
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Item exists, update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // New item, push to array
      cart.items.push({ productId, name, price, quantity, image, type, slug });
    }

    await cart.save();
  }

  res.status(200).json(cart);
});

// @desc    Update item quantity
// @route   PUT /api/cart/:productId
// @access  Private
export const updateQuantity = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    if (quantity <= 0) {
      // If quantity drops to 0 or below, we might just remove it or throw error.
      // Easiest is to remove it, but usually the frontend limits to 1.
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }
    await cart.save();
    res.status(200).json(cart);
  } else {
    res.status(404);
    throw new Error("Item not found in cart");
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
export const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  cart.items = cart.items.filter(
    (item) => item.productId.toString() !== productId
  );

  await cart.save();
  res.status(200).json(cart);
});

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });

  if (cart) {
    cart.items = [];
    await cart.save();
  }

  res.status(200).json({ items: [] });
});
