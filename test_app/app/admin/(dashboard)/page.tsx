"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../lib/api";

interface StatsCard {
  label: string;
  value: string | number;
  icon: string;
  sub?: string;
  color: string;
}

export default function AdminDashboard() {
  const [productCount, setProductCount] = useState<number | null>(null);
  const [orderCount, setOrderCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [pRes, oRes] = await Promise.allSettled([
          api.get("/products?limit=1"),
          api.get("/orders?limit=1"),
        ]);
        if (pRes.status === "fulfilled") setProductCount(pRes.value.data.total);
        if (oRes.status === "fulfilled") setOrderCount(oRes.value.data.total);
      } catch {
        /* backend may be off */
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const stats: StatsCard[] = [
    {
      label: "Total Products",
      value: loading ? "—" : (productCount ?? "—"),
      icon: "📦",
      sub: "In catalogue",
      color: "border-burnt-orange/20 bg-burnt-orange/5",
    },
    {
      label: "Total Orders",
      value: loading ? "—" : (orderCount ?? "—"),
      icon: "🛒",
      sub: "All time",
      color: "border-olive/20 bg-olive/5",
    },
    {
      label: "Store Status",
      value: "Live",
      icon: "🌿",
      sub: "Frontend running",
      color: "border-gold/20 bg-gold/5",
    },
    {
      label: "API Status",
      value: loading ? "Checking…" : (productCount !== null ? "Online" : "Offline"),
      icon: "⚡",
      sub: "localhost:5000",
      color: "border-dark-brown/10 bg-dark-brown/5",
    },
  ];

  const quickLinks = [
    { label: "Add New Product", href: "/admin/products/add", icon: "➕", desc: "Add a product to the catalogue" },
    { label: "View Products", href: "/admin/products", icon: "📋", desc: "Manage existing products" },
    { label: "View Storefront", href: "/", icon: "🏪", desc: "See what customers see" },
    { label: "Shop Page", href: "/products", icon: "🛍️", desc: "Browse the product listing" },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-dark-brown mb-1">Dashboard</h1>
        <p className="text-sm text-muted-brown">Welcome back, Admin. Here's your store at a glance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`rounded-2xl border p-5 flex flex-col gap-3 shadow-sm ${s.color}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{s.icon}</span>
              <span className="text-[0.65rem] tracking-widest uppercase text-muted-brown font-semibold">
                {s.label}
              </span>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-dark-brown">{s.value}</p>
              {s.sub && <p className="text-xs text-muted-brown mt-0.5">{s.sub}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-serif text-xl font-semibold text-dark-brown mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group bg-cream border border-warm-beige rounded-2xl p-5 hover:border-burnt-orange/40 hover:shadow-md hover:shadow-burnt-orange/10 transition-all duration-300"
            >
              <span className="text-2xl block mb-3">{link.icon}</span>
              <p className="font-semibold text-dark-brown text-sm mb-1 group-hover:text-burnt-orange transition-colors">
                {link.label}
              </p>
              <p className="text-xs text-muted-brown">{link.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Backend Hint */}
      <div className="bg-cream border border-warm-beige/80 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <span className="text-3xl">⚙️</span>
        <div className="flex-1">
          <p className="font-semibold text-dark-brown mb-1">Backend Setup Required</p>
          <p className="text-sm text-muted-brown">
            Make sure your Express server is running on{" "}
            <code className="px-1.5 py-0.5 bg-parchment border border-warm-beige rounded text-xs font-mono text-burnt-orange">
              http://localhost:5000
            </code>
            . Run{" "}
            <code className="px-1.5 py-0.5 bg-parchment border border-warm-beige rounded text-xs font-mono text-burnt-orange">
              cd backend && npm run dev
            </code>{" "}
            then{" "}
            <code className="px-1.5 py-0.5 bg-parchment border border-warm-beige rounded text-xs font-mono text-burnt-orange">
              npm run seed
            </code>{" "}
            to populate the database.
          </p>
        </div>
      </div>
    </div>
  );
}
