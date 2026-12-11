"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import SortSelect from "@/components/products/SortSelect";
import { sortProducts, type SortKey } from "@/lib/product-sort";
import type { CatalogProduct } from "@/types/product";

/** Product grid with sorting and an optional "4★ & up" filter. */
export default function ProductListClient({ products, defaultSort = "relevance" }: { products: CatalogProduct[]; defaultSort?: SortKey }) {
  const [sort, setSort] = useState<SortKey>(defaultSort);
  const [minRating, setMinRating] = useState(0);

  const shown = useMemo(
    () => sortProducts(products.filter((p) => (p.avg_rating ?? 0) >= minRating), sort),
    [products, sort, minRating]
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-slate-500">{shown.length} product{shown.length !== 1 ? "s" : ""}</p>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-500">
            Rating
            <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100">
              <option value={0}>All</option>
              <option value={4}>4★ &amp; up</option>
              <option value={3}>3★ &amp; up</option>
            </select>
          </label>
          <SortSelect value={sort} onChange={setSort} />
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="py-20 text-center text-slate-400">No products match.</p>
      ) : (
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
          {shown.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
