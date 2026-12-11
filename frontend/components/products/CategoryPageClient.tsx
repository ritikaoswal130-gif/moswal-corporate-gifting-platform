"use client";

import { useState, useMemo } from "react";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import MobileCategorySheet from "@/components/products/MobileCategorySheet";
import {
  getProductsByCategory,
  getCategorySlug,
} from "@/lib/catalog";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCatalog } from "@/contexts/CatalogContext";
import ProductCard from "@/components/products/ProductCard";
import SortSelect from "@/components/products/SortSelect";
import { SHOW_PRICES } from "@/lib/features";
import { sortProducts, type SortKey } from "@/lib/product-sort";

interface CategoryPageClientProps {
  category: string;
  categoryName: string;
  products: ReturnType<typeof getProductsByCategory>;
  categories: string[];
}

export default function CategoryPageClient({
  category,
  categoryName,
  products,
  categories,
}: CategoryPageClientProps) {
  const allProducts = useCatalog();
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("relevance");

  const filteredProducts = useMemo(() => {
    const base = !searchQuery.trim() ? products : (() => {
    const q = searchQuery.toLowerCase();
    return products.filter((p) =>
      [p.name, p.brand, p.material, p.color, p.customization_options]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
    })();
    return sortProducts(base, sort);
  }, [products, searchQuery, sort]);

  return (
    <section className="py-24 sm:py-32 bg-white min-h-screen">
      <Container>
        <Breadcrumb
          items={[
            { label: "Products", href: "/products" },
            { label: categoryName },
          ]}
        />

        <MobileCategorySheet />

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
            <div className="border border-slate-200 rounded-3xl p-6 sticky top-28">
              <h3 className="font-semibold text-xl mb-6">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat) => {
                  const slug = getCategorySlug(cat);
                  const count = getProductsByCategory(slug, allProducts).length;
                  const isActive = slug === category;

                  return (
                    <Link
                      key={slug}
                      href={`/products/${slug}`}
                      className={`block px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-blue-700 font-medium"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`ml-2 text-xs ${
                          isActive ? "text-blue-400" : "text-slate-400"
                        }`}
                      >
                        ({count})
                      </span>
                    </Link>
                  );
                })}
              </div>
              {SHOW_PRICES && <Link href="/products/price" className="mt-6 block rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700 hover:bg-blue-100">
                Shop by price →
              </Link>}
            </div>
          </aside>

          {/* Product Grid */}
          <div>
            <h1 className="text-4xl font-semibold text-slate-900 mb-2">
              {categoryName}
            </h1>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-slate-500">
                {products.length} product{products.length !== 1 ? "s" : ""}
              </p>
              <SortSelect value={sort} onChange={setSort} />
            </div>

            {/* Search Bar */}
            <div className="mb-6 relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder={`Search in ${categoryName}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-slate-200 rounded-2xl pl-11 pr-10 py-3.5 text-sm outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 text-slate-400">
                {searchQuery ? (
                  <div>
                    <p className="text-lg font-medium text-slate-600 mb-1">
                      No matches found
                    </p>
                    <p className="text-sm">Try a different search term</p>
                  </div>
                ) : (
                  "No products found in this category."
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(index, 12) * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}