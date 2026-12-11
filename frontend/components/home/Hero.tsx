"use client";

import Container from "../ui/Container";
import { Award, Truck, Brush, ClipboardList } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import Link from "next/link";
import { motion } from "@/components/ui/static-motion";
import { getCategorySlug } from "@/lib/catalog";
import { useCatalog } from "@/contexts/CatalogContext";

const heroCategories = [
  { name: "Gift Sets", count: 0 },
  { name: "Drinkware", count: 0 },
  { name: "Diaries & Notebooks", count: 0 },
  { name: "Bags", count: 0 },
];

const getCategoryData = (products: ReturnType<typeof useCatalog>) => {
  return heroCategories.map((cat) => {
    const categoryProducts = products.filter((p) => p.category === cat.name);
    const firstProduct = categoryProducts[0];
    return {
      ...cat,
      count: categoryProducts.length,
      slug: getCategorySlug(cat.name),
      image: firstProduct?.image_path || "",
    };
  });
};

// Subtle floating animation variants
const floatVariants = {
  initial: { opacity: 0, y: 40, scale: 0.95 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

export default function Hero() {
  const products = useCatalog();
  const categories = getCategoryData(products);
  const trustItems = [
    "45+ Years Experience",
    "100+ Categories",
    "Pan India Delivery",
    "Custom Branding",
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center min-h-auto lg:min-h-[80vh] py-10 lg:py-16">
          
          {/* LEFT CONTENT */}
          <div className="max-w-xl min-w-0">
            <AnimatedSection>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Bulk Corporate Gifts
                <span className="block text-blue-600 mt-1 lg:mt-2">
                  Built For Modern Brands
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="mt-5 lg:mt-6 text-base lg:text-lg text-slate-600 leading-relaxed">
                Customized corporate gifts, employee welcome kits,
                promotional merchandise, and premium branding solutions
                delivered across India.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-8">
                <Link
                  href="/request-quote"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-medium transition-all duration-300 text-center text-sm lg:text-base shadow-sm hover:shadow-md"
                >
                  Request Quote
                </Link>

                <Link
                  href="/products"
                  className="border border-slate-300 hover:bg-slate-50 text-slate-900 px-6 py-3.5 rounded-xl font-medium transition-all duration-300 text-center text-sm lg:text-base"
                >
                  Explore Products
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { Icon: Award, text: "Serving businesses since 1989" },
                  { Icon: Truck, text: "Pan India delivery" },
                  { Icon: Brush, text: "Custom branding" },
                  { Icon: ClipboardList, text: "Bulk orders, quoted to your quantity" },
                ].map(({ Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          {/* RIGHT: Category Cards */}
          <div className="relative min-w-0">
            {/* Desktop: Floating 2x2 Grid */}
            <div className="hidden lg:grid grid-cols-2 gap-4 relative">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  custom={index}
                  variants={floatVariants}
                  initial="initial"
                  animate="animate"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={`
                    ${index === 0 ? "lg:-rotate-1" : ""}
                    ${index === 1 ? "lg:rotate-1 lg:mt-4" : ""}
                    ${index === 2 ? "lg:-rotate-1 lg:-mt-2" : ""}
                    ${index === 3 ? "lg:rotate-1 lg:mt-2" : ""}
                  `}
                >
                  <Link
                    href={`/products/${category.slug}`}
                    className="block group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow duration-500 bg-white"
                  >
                    {/* Image */}
                    <div className="absolute inset-0">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </div>

                    {/* Text */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-0.5">
                        {category.count} Products
                      </p>
                      <h3 className="text-sm font-bold text-white leading-tight">
                        {category.name}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile: Horizontal Scroll */}
            <div className="lg:hidden relative">
              <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                    className="snap-start shrink-0 w-[70vw] sm:w-[45vw]"
                  >
                    <Link
                      href={`/products/${category.slug}`}
                      className="block group relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-transform duration-200 bg-white"
                    >
                      <div className="absolute inset-0">
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-0.5">
                          {category.count} Products
                        </p>
                        <h3 className="text-base font-bold text-white">
                          {category.name}
                        </h3>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Scroll hint */}
              <div className="flex justify-center gap-1.5 mt-1 lg:hidden">
                {categories.map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Hide scrollbar utility */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
