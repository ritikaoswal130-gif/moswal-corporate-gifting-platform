import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";
import { getPublicProducts } from "@/lib/public-catalog";
import { getCategories, getCategorySlug } from "@/lib/catalog";
import { SHOW_PRICES } from "@/lib/features";
import { PRICE_RANGES } from "@/lib/price-ranges";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getPublicProducts();
  const now = new Date();
  const pages = ["", "/products", "/customization", "/about", "/contact", "/request-quote", "/privacy-policy", "/terms-of-service"];

  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...(SHOW_PRICES ? ["/products/price", ...PRICE_RANGES.map((r) => `/products/price/${r.slug}`)] : []).map((p) => ({
      url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6,
    })),
    ...getCategories(products).map((c) => ({
      url: `${SITE_URL}/products/${getCategorySlug(c)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${SITE_URL}/products/${getCategorySlug(p.category)}/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
    })),
  ];
}
