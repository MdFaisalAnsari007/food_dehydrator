import type { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";
import axios from "axios";

// Using the backend API URL directly for Server Side Rendering SEO metadata
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { data } = await axios.get(`${API_URL}/products/${slug}`);
    const product = data.data;
    if (!product) return { title: "Product Not Found — Terra Harvest" };
    return {
      title: `${product.name} — Terra Harvest`,
      description: product.description,
      keywords: [product.name, product.category, "dehydrated fruit", "organic", "dried fruit"],
    };
  } catch (error) {
    return { title: "Product Not Found — Terra Harvest" };
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  // Pass the slug to the client component to handle the actual data fetching through Redux
  return <ProductDetailClient slug={slug} />;
}
