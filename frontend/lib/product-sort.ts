import type { CatalogProduct } from "@/types/product";

export type SortKey = "relevance" | "price_asc" | "price_desc" | "rating" | "name";

import { SHOW_PRICES } from "@/lib/features";

const ALL_SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Featured" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name A–Z" },
];

/** Returns a sorted copy. Products without a price always go last when sorting by price. */
export const SORT_OPTIONS = ALL_SORT_OPTIONS.filter((o) => SHOW_PRICES || !o.value.startsWith("price"));

export function sortProducts(list: CatalogProduct[], sort: SortKey): CatalogProduct[] {
  const out = [...list];
  const price = (p: CatalogProduct) => p.price_min ?? null;
  switch (sort) {
    case "price_asc":
      return out.sort((a, b) => (price(a) === null ? 1 : price(b) === null ? -1 : price(a)! - price(b)!));
    case "price_desc":
      return out.sort((a, b) => (price(a) === null ? 1 : price(b) === null ? -1 : price(b)! - price(a)!));
    case "rating":
      return out.sort((a, b) => (b.avg_rating ?? 0) - (a.avg_rating ?? 0) || (b.review_count ?? 0) - (a.review_count ?? 0));
    case "name":
      return out.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return out; // API order: featured first, then name
  }
}
