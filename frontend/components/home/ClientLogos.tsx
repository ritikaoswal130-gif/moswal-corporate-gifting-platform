"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const clients = [
  "CLIENT 01",
  "CLIENT 02",
  "CLIENT 03",
  "CLIENT 04",
  "CLIENT 05",
  "CLIENT 06",
  "CLIENT 07",
  "CLIENT 08",
];

export default function ClientLogos() {
  return (
    <section className="relative py-32 overflow-hidden bg-slate-50">
      <Container>
        <AnimatedSection>
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-4">
              Trusted By Businesses
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
              Supporting Corporate Gifting Across Industries
            </h2>
          </div>
        </AnimatedSection>

        <div className="relative">

          {/* Left Blur */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />

          {/* Right Blur */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10" />

          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="flex gap-6 w-max"
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client}-${index}`}
                className="
                  min-w-[220px]
                  h-[110px]
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  flex
                  items-center
                  justify-center
                  font-semibold
                  tracking-wide
                  text-slate-600
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-md
                "
              >
                {client}
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
