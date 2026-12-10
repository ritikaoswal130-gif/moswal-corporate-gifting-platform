import { CatalogProduct } from "@/types/product";
import catalogJson from "./catalog.json";

export const allProducts: CatalogProduct[] = (catalogJson as any).products || [];
export const generatedAt = (catalogJson as any).generated_at || "";

// ─── Filters ───

export const readyProducts = allProducts.filter(
  (p) => p.review_status === "READY" && p.category !== "Uncategorized"
);

// ─── Slug Helpers ───

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

// ─── Category Helpers ───

export function getCategories(products: CatalogProduct[] = readyProducts): string[] {
  const cats = new Set(products.map((p) => p.category));
  return Array.from(cats).sort();
}

export function getCategorySlug(categoryName: string): string {
  return slugify(categoryName);
}

export function getCategoryNameFromSlug(slug: string, products: CatalogProduct[] = readyProducts): string | undefined {
  const product = products.find((p) => slugify(p.category) === slug);
  return product?.category;
}

export function getProductsByCategory(categorySlug: string, products: CatalogProduct[] = readyProducts): CatalogProduct[] {
  return products.filter((p) => slugify(p.category) === categorySlug);
}

export function getProductBySlug(slug: string, products: CatalogProduct[] = readyProducts): CatalogProduct | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductBySlugAndCategory(
  categorySlug: string,
  productSlug: string,
  products: CatalogProduct[] = readyProducts
): CatalogProduct | undefined {
  return products.find(
    (p) => slugify(p.category) === categorySlug && p.slug === productSlug
  );
}

export function getRelatedProducts(
  product: CatalogProduct,
  limit: number = 4,
  products: CatalogProduct[] = readyProducts
): CatalogProduct[] {
  return products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.category === product.category || p.brand === product.brand)
    )
    .slice(0, limit);
}

// ─── Image Helper ───

// image_path already starts with /products/ in the Excel
export function getImageUrl(imagePath: string): string {
  if (!imagePath) return "";
  // If it already starts with /, use as-is
  if (imagePath.startsWith("/")) return imagePath;
  // Otherwise prepend /products/
  return `/products/${imagePath}`;
}
