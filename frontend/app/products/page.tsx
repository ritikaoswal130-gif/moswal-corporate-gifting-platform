"use client";

import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { getCategories, getCategorySlug } from "@/lib/catalog";
import { useCatalog } from "@/contexts/CatalogContext";
import Link from "next/link";
import { motion } from "framer-motion";
import ProductsTabs from "@/components/products/ProductsTabs";

export default function ProductsPage() {
  const products = useCatalog();
  const categories = getCategories(products);

  // Get preview image + count for each category
  const categoryCards = categories.map((cat) => {
    const categoryProducts = products.filter((p) => p.category === cat);
    const firstProduct = categoryProducts[0];
    return {
      name: cat,
      slug: getCategorySlug(cat),
      count: categoryProducts.length,
      image: firstProduct?.image_path || "",
    };
  });

  return (
    <section className="py-24 lg:py-32 bg-white min-h-screen">
      <Container>
        <AnimatedSection>
          <div className="mb-12 lg:mb-16">
            <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
              Corporate Gifts Collection
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl text-base lg:text-lg">
              Browse our wide range of corporate gifting solutions designed for
              employees, clients, events and brand promotions.
            </p>
          </div>
        </AnimatedSection>

        <ProductsTabs active="category" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
          {categoryCards.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: "easeOut",
              }}
            >
              <Link
                href={`/products/${cat.slug}`}
                className="block group relative aspect-[4/3] rounded-2xl lg:rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 bg-white"
              >
                {/* Image */}
                <div className="absolute inset-0">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                  <p className="text-[10px] lg:text-xs font-semibold uppercase tracking-wider text-white/60 mb-1">
                    {cat.count} Products
                  </p>
                  <h3 className="text-base lg:text-lg font-bold text-white leading-tight">
                    {cat.name}
                  </h3>
                </div>

                {/* Hover arrow */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
