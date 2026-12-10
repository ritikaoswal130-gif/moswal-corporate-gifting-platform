import { notFound } from "next/navigation";
import {
  getCategoryNameFromSlug,
  getProductsByCategory,
  getCategories,
} from "@/lib/catalog";
import CategoryPageClient from "@/components/products/CategoryPageClient";
import { getPublicProducts } from "@/lib/public-catalog";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const products = await getPublicProducts();
  const categoryName = getCategoryNameFromSlug(category, products);
  if (!categoryName) return { title: "Not Found" };
  return {
    title: `${categoryName} | Corporate Gifting`,
    description: `Browse ${categoryName} for your corporate gifting needs.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const allProducts = await getPublicProducts();
  const categoryName = getCategoryNameFromSlug(category, allProducts);

  if (!categoryName) {
    notFound();
  }

  const products = getProductsByCategory(category, allProducts);
  const categories = getCategories(allProducts);

  return (
    <CategoryPageClient
      category={category}
      categoryName={categoryName}
      products={products}
      categories={categories}
    />
  );
}
