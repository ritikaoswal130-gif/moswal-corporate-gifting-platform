"use client";

import { SHOW_PRICES } from "@/lib/features";
import Link from "next/link";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/admin-api";
import { Notice, PageHeader } from "@/components/admin/ui";

interface Stats {
  products: { active: number; inactive: number; no_price: number; no_image: number };
  categories: number; pending_reviews: number; new_quotes: number; open_quotes: number; enquiries: number; customers: number;
}

export default function AdminDashboard() {
  const [s, setS] = useState<Stats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi.stats().then(setS).catch((e) => setError(e.message));
  }, []);

  const cards = s && [
    { label: "New quote requests", value: s.new_quotes, href: "/admin/quotes", accent: s.new_quotes > 0 },
    { label: "Reviews to approve", value: s.pending_reviews, href: "/admin/reviews", accent: s.pending_reviews > 0 },
    { label: "Active products", value: s.products.active, href: "/admin/products" },
    ...(SHOW_PRICES ? [{ label: "Products without price", value: s.products.no_price, href: "/admin/products?missing=price" }] : []),
    { label: "Products without image", value: s.products.no_image, href: "/admin/products?missing=image" },
    { label: "Inactive products", value: s.products.inactive, href: "/admin/products?status=inactive" },
    { label: "Categories", value: s.categories, href: "/admin/categories" },
    { label: "Website enquiries", value: s.enquiries, href: "/admin/quotes?tab=enquiries" },
    { label: "Customers", value: s.customers, href: "/admin" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="What needs your attention" />
      {error && <Notice kind="error">{error}</Notice>}
      {!s && !error && <p className="text-slate-500">Loading…</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards?.map((c) => (
          <Link key={c.label} href={c.href}
            className={`rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md ${c.accent ? "border-blue-300" : "border-slate-200"}`}>
            <p className="text-sm text-slate-500">{c.label}</p>
            <p className={`mt-2 text-3xl font-semibold ${c.accent ? "text-blue-600" : "text-slate-900"}`}>{c.value}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
