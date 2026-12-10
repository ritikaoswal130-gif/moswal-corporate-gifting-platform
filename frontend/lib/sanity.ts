import "server-only";

import { createClient } from "next-sanity";
import type { CatalogProduct } from "@/types/product";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: "2026-10-03", useCdn: true })
  : null;

const productsQuery = `*[_type == "product" && visible == true && reviewStatus == "approved" && category->enabled != false] | order(category->sortOrder asc, title asc) {
  "name": title,
  "slug": slug.current,
  "category": category->title,
  brand,
  "short_description": shortDescription,
  description,
  "image_path": coalesce(image.asset->url, imageUrl),
  "moq": coalesce(moq, 50),
  material,
  color,
  capacity,
  dimensions,
  featured,
  "best_seller": false,
  "new_arrival": false,
  "eco_friendly": false,
  "customization_options": array::join(customizationOptions, ","),
  "source_folder": "",
  "source_file": legacySourceFile,
  "review_status": reviewStatus
}`;

export async function getSanityProducts(): Promise<CatalogProduct[] | null> {
  if (!client) return null;

  try {
    const products = await client.fetch<CatalogProduct[]>(productsQuery, {}, { next: { revalidate: 60 } });
    return products.length > 0 ? products : null;
  } catch (error) {
    console.error("Sanity catalogue fetch failed; using the legacy catalogue.", error);
    return null;
  }
}
