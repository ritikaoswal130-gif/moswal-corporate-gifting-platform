import Link from "next/link";

import { SHOW_PRICES } from "@/lib/features";

export default function ProductsTabs({ active }: { active: "category" | "price" }) {
  if (!SHOW_PRICES) return null;
  const base = "px-5 py-2.5 rounded-full text-sm font-medium transition-colors";
  return (
    <nav aria-label="Browse products by" className="mb-10 inline-flex gap-1 rounded-full bg-slate-100 p-1">
      <Link href="/products" className={`${base} ${active === "category" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`} aria-current={active === "category" ? "page" : undefined}>
        Shop by category
      </Link>
      <Link href="/products/price" className={`${base} ${active === "price" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`} aria-current={active === "price" ? "page" : undefined}>
        Shop by price
      </Link>
    </nav>
  );
}
