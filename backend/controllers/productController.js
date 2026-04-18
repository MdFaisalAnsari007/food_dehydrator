import Product from "../models/productModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import { generateSlug } from "../utils/helpers.js";

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all products (filtering, sorting, pagination)
// @route   GET /api/products
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
export const getProducts = asyncHandler(async (req, res) => {
  const { type, category, sort, page = 1, limit = 12, featured, keyword } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;
  if (featured === "true") filter.isFeatured = true;
  
  if (keyword) {
    filter.name = {
      $regex: keyword,
      $options: "i",
    };
  }

  let sortObj = { createdAt: -1 }; // Default: newest first
  if (sort === "price_asc") sortObj = { price: 1 };
  if (sort === "price_desc") sortObj = { price: -1 };
  if (sort === "newest" || sort === "popular") sortObj = { createdAt: -1 };

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(200, Math.max(1, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortObj).skip(skip).limit(limitNum).lean(),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    count: products.length,
    data: products,
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single product by slug
// @route   GET /api/products/:slug
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
export const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug }).lean();

  if (!product) {
    res.status(404);
    throw new Error(`Product not found: "${req.params.slug}"`);
  }

  res.status(200).json({ success: true, data: product });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create a new product (supports multipart/form-data with image)
// @route   POST /api/products
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, type, price, stock, category, isFeatured } = req.body;

  // ── Build image array ───────────────────────────────────────────────────
  const images = [];

  // Uploaded file via Cloudinary (multer-storage-cloudinary sets req.file.path to the URL)
  if (req.file?.path) {
    images.push(req.file.path);
  }

  // Also accept comma-separated URL strings from the form (for manual URL entry)
  if (req.body.imageUrls) {
    const urlList = req.body.imageUrls
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean);
    images.push(...urlList);
  }

  // ── Slug: prevent duplicates ────────────────────────────────────────────
  let slug = generateSlug(name);
  const exists = await Product.findOne({ slug }).lean();
  if (exists) slug = `${slug}-${Date.now()}`;

  const product = await Product.create({
    name,
    slug,
    description,
    type,
    price: parseFloat(price),
    stock: parseInt(stock) || 0,
    category,
    images,
    isFeatured: isFeatured === "true" || isFeatured === true,
  });

  res.status(201).json({ success: true, data: product });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update a product (supports optional new image upload)
// @route   PUT /api/products/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  // ── Handle image update ─────────────────────────────────────────────────
  if (req.file?.path) {
    // Replace images with newly uploaded file
    req.body.images = [req.file.path];
  } else if (req.body.imageUrls) {
    req.body.images = req.body.imageUrls
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean);
  }

  // Regenerate slug if name changed
  if (req.body.name && req.body.name !== product.name) {
    req.body.slug = generateSlug(req.body.name);
  }

  // Coerce types from form-data strings
  if (req.body.price) req.body.price = parseFloat(req.body.price);
  if (req.body.stock) req.body.stock = parseInt(req.body.stock);
  if (req.body.isFeatured !== undefined) {
    req.body.isFeatured = req.body.isFeatured === "true" || req.body.isFeatured === true;
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).lean();

  res.status(200).json({ success: true, data: updated });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  await product.deleteOne();
  res.status(200).json({ success: true, message: "Product deleted successfully" });
});
// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
export const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error("Product already reviewed");
  }

  const review = {
    name: req.user.name,
    rating: Number(rating),
    comment,
    user: req.user._id,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((acc, item) => item.rating + acc, 0) /
    product.reviews.length;

  await product.save();
  res.status(201).json({ success: true, message: "Review added" });
});
