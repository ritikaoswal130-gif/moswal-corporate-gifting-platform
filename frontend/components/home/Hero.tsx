"use client";

import AnimatedSection from "../ui/AnimatedSection";
import Container from "../ui/Container";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const trustItems = [
   "45+ Years Experience",
  "100+ Product Categories",
  "Pan India Delivery",
  "Custom Branding",
  ];

  const categories = [
    "T-Shirts",
    "Drinkware",
    "Tech Gifts",
    "Gift Sets",
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh] py-32">

          {/* LEFT CONTENT */}

          <div>
            <AnimatedSection>
              <div className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 mb-8">
                Premium Corporate Gifting Solutions
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 leading-tight">
                Bulk Corporate Gifts
                <span className="block text-blue-600">
                  Built For Modern Brands
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="mt-8 text-lg text-slate-600 leading-relaxed max-w-xl">
                Customized corporate gifts, employee welcome kits,
                promotional merchandise, event giveaways and premium
                branding solutions delivered across India.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-4 mt-10">
                <button
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-7
                    py-4
                    rounded-xl
                    font-medium
                    transition-all
                    duration-300
                  "
                >

<Link
  href="/request-quote"
  className="..."
>
  Request Quote
</Link>
                </button>

                <button
                  className="
                    border
                    border-slate-300
                    hover:bg-slate-50
                    text-slate-900
                    px-7
                    py-4
                    rounded-xl
                    font-medium
                    transition-all
                    duration-300
                  "
                >
                  Explore Products
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
                {trustItems.map((item) => (
                  <div
                    key={item}
                    className="
                      rounded-2xl
                      border
                      border-slate-200
                      px-4
                      py-4
                      text-center
                      text-sm
                      font-medium
                      text-slate-700
                    "
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT VISUAL */}

          <AnimatedSection delay={0.2}>
            <div className="relative">

              <div
                className="
                  absolute
                  inset-0
                  bg-blue-50
                  rounded-[40px]
                  blur-3xl
                  opacity-60
                "
              />

              <div className="relative grid grid-cols-2 gap-6">

                {categories.map((category, index) => (
                  <motion.div
                    key={category}
                    whileHover={{
                      y: -8,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="
                      bg-white
                      rounded-3xl
                      border
                      border-slate-200
                      p-8
                      shadow-sm
                      min-h-[180px]
                      flex
                      items-end
                    "
                  >
                    <div>
                      <p className="text-sm text-slate-500 mb-2">
                        Category
                      </p>

                      <h3 className="text-xl font-semibold text-slate-900">
                        {category}
                      </h3>
                    </div>
                  </motion.div>
                ))}

              </div>
            </div>
          </AnimatedSection>

        </div>
      </Container>
    </section>
  );
}