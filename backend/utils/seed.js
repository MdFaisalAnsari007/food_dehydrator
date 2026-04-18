import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/productModel.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { generateSlug } from "./helpers.js";

const sampleProducts = [
  {
    name: "Dried Mango Slices",
    description:
      "Sun-ripened Alphonso mangoes slowly dehydrated to lock in tropical sweetness. No added sugar, no preservatives.",
    type: "dried",
    price: 13.49,
    images: ["/images/product-mangoes.png"],
    stock: 150,
    category: "tropical",
    isFeatured: true,
  },
  {
    name: "Golden Banana Chips",
    description:
      "Crispy banana slices dehydrated to golden perfection. Naturally sweet with a satisfying crunch.",
    type: "dried",
    price: 9.99,
    images: ["/images/product-bananas.png"],
    stock: 200,
    category: "tropical",
    isFeatured: true,
  },
  {
    name: "Apple Rings",
    description:
      "Heirloom apple rings lightly dusted with cinnamon. Slow-dehydrated for maximum crunch.",
    type: "dried",
    price: 11.49,
    images: ["/images/product-apples.png"],
    stock: 120,
    category: "orchard",
    isFeatured: false,
  },
  {
    name: "Sun-Dried Orange Crisps",
    description:
      "Tangy, vitamin-C rich orange crisps dried under the sun without any additives.",
    type: "dried",
    price: 12.99,
    images: ["/images/product-oranges.png"],
    stock: 100,
    category: "citrus",
    isFeatured: true,
  },
  {
    name: "Wild Strawberry Bites",
    description:
      "Freeze-dried wild strawberries that burst with intense berry flavour in every bite.",
    type: "dried",
    price: 14.99,
    images: ["/images/product-strawberries.png"],
    stock: 80,
    category: "berries",
    isFeatured: true,
  },
  {
    name: "Banana Powder",
    description:
      "100% pure banana flour ground from sun-dried bananas. Perfect for smoothies and baking.",
    type: "powder",
    price: 16.99,
    images: ["/images/product-bananas.png"],
    stock: 90,
    category: "tropical",
    isFeatured: true,
  },
  {
    name: "Beetroot Powder",
    description:
      "Cold-processed deep-ruby beetroot powder loaded with nitrates and antioxidants.",
    type: "powder",
    price: 18.99,
    images: ["/images/product-oranges.png"],
    stock: 70,
    category: "vegetables",
    isFeatured: false,
  },
  {
    name: "Mango Powder",
    description:
      "Stone-ground Alphonso mango powder — tangy, tropical, and endlessly versatile.",
    type: "powder",
    price: 15.99,
    images: ["/images/product-mangoes.png"],
    stock: 110,
    category: "tropical",
    isFeatured: false,
  },
];

const seed = async () => {
  await connectDB();

  try {
    await Product.deleteMany();
    await User.deleteMany();
    console.log("🗑️  Cleared existing products and users.");

    // Seed admin user
    const adminUser = await User.create({
      name: "Admin TerraHarvest",
      email: "admin@terraharvest.com",
      password: "admin123", // Will be hashed via pre-save middleware in userModel
      role: "admin",
    });
    console.log(`👤  Admin user seeded: ${adminUser.email}`);

    const withSlugs = sampleProducts.map((p) => ({
      ...p,
      slug: generateSlug(p.name),
    }));

    await Product.insertMany(withSlugs);
    console.log(`🌱  Seeded ${withSlugs.length} products successfully.`);
  } catch (err) {
    console.error("❌  Seeding failed:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌  MongoDB connection closed.");
    process.exit(0);
  }
};

seed();
