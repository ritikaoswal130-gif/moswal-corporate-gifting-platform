"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Corporate Apparel",
    description:
      "T-Shirts, Jackets, Caps and Branded Employee Wear",
    size: "large",
  },
  {
    title: "Drinkware",
    description:
      "Bottles, Flasks, Mugs and Daily Essentials",
    size: "small",
  },
  {
    title: "Tech Gifts",
    description:
      "Power Banks, Speakers, USB Drives and Gadgets",
    size: "small",
  },
  {
    title: "Gift Sets",
    description:
      "Premium Executive Kits and Corporate Hampers",
    size: "large",
  },
];
export default function FeaturedCategories() {
  return (
    <section className="py-28 bg-white">
      <Container>

        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="uppercase tracking-[0.2em] text-sm text-blue-600 mb-4">
              Product Categories
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Corporate Gifts Designed For Every Occasion
            </h2>

            <p className="mt-6 text-lg text-slate-600">
              Explore premium gifting solutions tailored for employees,
              clients, channel partners and corporate events.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-4 gap-6">

          {categories.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -6,
              }}
              transition={{
                duration: 0.25,
              }}
              className={`
                rounded-[32px]
                border
                border-slate-200
                bg-white
                p-8
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300

                ${
                  item.size === "large"
                    ? "lg:col-span-2 min-h-[320px]"
                    : "min-h-[320px]"
                }
              `}
            >
              <div className="h-full flex flex-col justify-between">

                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 mb-8" />

                  <h3 className="text-2xl font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-10 text-blue-600 font-medium">
                  Explore Category
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
}