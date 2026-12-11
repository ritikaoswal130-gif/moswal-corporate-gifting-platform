import "server-only";

import type { CatalogProduct, ProductDetail } from "@/types/product";

// Server-side only: prefer a private API_URL, fall back to the public one.
const API = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1").replace(/\/$/, "");
const REVALIDATE = 60; // seconds: edits in /admin appear on the site within about a minute

async function get<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE } });
  if (res.status === 404) return null;
  // Throw rather than silently publishing an empty shop.
  if (!res.ok) throw new Error(`API ${path} failed with ${res.status}`);
  return (await res.json()).data as T;
}

const num = (v: unknown): number | null => (v === null || v === undefined || v === "" ? null : Number(v));

function toProduct(r: any): CatalogProduct {
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    category: r.category?.name ?? "",
    brand: r.brand?.name ?? r.brand ?? "",
    short_description: r.short_description ?? "",
    description: r.description ?? "",
    image_path: r.image_url ?? r.images?.[0]?.url ?? "",
    moq: r.moq ?? 50,
    material: r.material ?? "",
    color: r.color ?? "",
    capacity: r.capacity ?? "",
    dimensions: r.dimensions ?? "",
    featured: !!r.featured,
    best_seller: !!r.best_seller,
    new_arrival: !!r.new_arrival,
    eco_friendly: !!r.eco_friendly,
    customization_options: Array.isArray(r.customization_options) ? r.customization_options.join(",") : "",
    source_folder: "",
    source_file: "",
    review_status: "READY",
    price_min: num(r.price_min),
    price_max: num(r.price_max),
    price_unit: r.price_unit ?? "Piece",
    avg_rating: r.avg_rating ?? 0,
    review_count: r.review_count ?? 0,
    group_name: r.group_name ?? null,
    price_range: r.price_range ?? null,
  };
}

/** Every active product (lean: no long description) for menus, listings, search and price pages. */
export async function getPublicProducts(): Promise<CatalogProduct[]> {
  const rows = await get<any[]>("/catalog");
  return (rows ?? []).map(toProduct);
}

/** One product with photos, specifications and related products; null if it does not exist. */
export async function getProductDetail(slug: string): Promise<{ product: ProductDetail; related: CatalogProduct[] } | null> {
  const data = await get<{ product: any; relatedProducts: any[] }>(`/products/${encodeURIComponent(slug)}`);
  if (!data) return null;
  const p = data.product;
  const product: ProductDetail = {
    ...toProduct(p),
    images: (p.images ?? []).map((i: any) => ({ id: i.id, url: i.url, alt_text: i.alt_text, is_primary: i.is_primary })),
    specifications: Array.isArray(p.specifications) ? p.specifications : [],
    tags: (p.tags ?? []).map((t: any) => t.tag?.name).filter(Boolean),
  };
  return { product, related: (data.relatedProducts ?? []).map((r) => ({ ...toProduct({ ...r, category: p.category }), })) };
}
