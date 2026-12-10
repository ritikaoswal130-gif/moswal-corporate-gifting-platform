"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import Link from "next/link";
import { motion } from "framer-motion";
import { getCategories, getCategorySlug } from "@/lib/catalog";
import { useCatalog } from "@/contexts/CatalogContext";
import { useRef } from "react";

export default function FeaturedCategories() {
  const products = useCatalog();
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories = getCategories(products);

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

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollContainer = scrollRef.current;

    const firstCard =
      scrollContainer.firstElementChild as HTMLElement | null;

    const computedStyles = window.getComputedStyle(scrollContainer);

    const gap =
      Number.parseFloat(
        computedStyles.columnGap || computedStyles.gap || "0"
      ) || 0;

    const scrollAmount = firstCard
      ? firstCard.offsetWidth + gap
      : 300;

    scrollContainer.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#eaf0f6] py-20 lg:py-28">
      {/* Corporate background decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-[-90px]
          top-20
          h-64
          w-64
          rotate-12
          rounded-[42px]
          border
          border-blue-300/40
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-[-80px]
          top-10
          h-80
          w-80
          -rotate-12
          rounded-[52px]
          border
          border-slate-300
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-[-100px]
          left-[12%]
          h-72
          w-72
          rotate-45
          rounded-[48px]
          border
          border-blue-200/70
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-20
          right-[12%]
          h-24
          w-24
          rounded-3xl
          border
          border-slate-300/80
        "
      />

      <Container>
        <AnimatedSection>
          <div className="relative z-10 mb-10 flex items-end justify-between gap-8 lg:mb-14">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-blue-600 lg:text-sm">
                Product Categories
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 lg:text-5xl">
                Corporate Gifts Designed For Every Occasion
              </h2>
            </div>

            {/* Desktop arrows */}
            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  bg-white
                  text-slate-600
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:border-blue-600
                  hover:bg-blue-600
                  hover:text-white
                  hover:shadow-md
                "
                aria-label="Scroll left"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  bg-white
                  text-slate-600
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:border-blue-600
                  hover:bg-blue-600
                  hover:text-white
                  hover:shadow-md
                "
                aria-label="Scroll right"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </AnimatedSection>
      </Container>

      {/* Carousel */}
      <div className="relative z-10 mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="
            flex
            gap-4
            overflow-x-auto
            scroll-smooth
            snap-x
            snap-mandatory
            pb-8
            pt-4
            [-ms-overflow-style:none]
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            lg:gap-6
          "
          style={{
            perspective: "1200px",
          }}
        >
          {categoryCards.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{
                opacity: 0,
                y: 36,
                scale: 0.9,
                rotateY: index % 2 === 0 ? -12 : 12,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateY: 0,
              }}
              whileHover={{
                y: -10,
                scale: 1.025,
                rotateZ: index % 2 === 0 ? -1 : 1,
                transition: {
                  duration: 0.25,
                  ease: "easeOut",
                },
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                type: "spring",
                stiffness: 105,
                damping: 16,
                delay: (index % 4) * 0.06,
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="
                w-[230px]
                shrink-0
                snap-start
                will-change-transform
                sm:w-[250px]
                lg:w-[272px]
              "
            >
              <Link
                href={`/products/${cat.slug}`}
                className="
                  group
                  relative
                  block
                  aspect-[4/5]
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-slate-300
                  bg-slate-200
                  shadow-[0_8px_24px_rgba(15,23,42,0.10)]
                  transition-all
                  duration-500
                  hover:border-blue-400
                  hover:shadow-[0_24px_50px_rgba(37,99,235,0.18)]
                "
              >
                {/* Image */}
                <div className="absolute inset-0">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:scale-110
                      "
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-300" />
                  )}

                  {/* Solid image overlay for text visibility */}
                  <div className="absolute inset-0 bg-slate-950/35 transition-colors duration-500 group-hover:bg-slate-950/45" />
                </div>

                {/* Category text — no box */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 text-left">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/75">
                    {cat.count} Products
                  </p>

                  <h3 className="text-lg font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
                    {cat.name}
                  </h3>
                </div>

                {/* Hover arrow */}
                <div
                  className="
                    absolute
                    right-3
                    top-3
                    z-10
                    flex
                    h-9
                    w-9
                    translate-y-2
                    scale-90
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-slate-900
                    opacity-0
                    shadow-md
                    transition-all
                    duration-300
                    group-hover:translate-y-0
                    group-hover:scale-100
                    group-hover:opacity-100
                  "
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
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
      </div>

      {/* CTA */}
      <Container>
        <AnimatedSection delay={0.1}>
          <div className="relative z-10 mt-8 text-center lg:mt-10">
            <Link
              href="/products"
              className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-blue-600
                px-8
                py-4
                text-base
                font-medium
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-blue-700
                hover:shadow-md
              "
            >
              Explore All Categories

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
