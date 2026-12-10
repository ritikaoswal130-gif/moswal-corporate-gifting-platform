import "server-only";

import { readyProducts } from "@/lib/catalog";
import { getSanityProducts } from "@/lib/sanity";
import type { CatalogProduct } from "@/types/product";

/** Uses reviewed Sanity content when configured; legacy data remains available during migration. */
export async function getPublicProducts(): Promise<CatalogProduct[]> {
  return (await getSanityProducts()) || readyProducts;
}
