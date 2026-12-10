"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const services = [
  {
    title: "Screen Printing",
    description:
      "Ideal for apparel, event merchandise and promotional gifting requirements.",
  },
  {
    title: "Embroidery",
    description:
      "Premium stitching solutions for caps, jackets, polo shirts and uniforms.",
  },
  {
    title: "Laser Engraving",
    description:
      "Permanent branding for bottles, metal products, executive gifts and accessories.",
  },
  {
    title: "Custom Packaging",
    description:
      "Elevate gifting experiences with personalized packaging and presentation.",
  },
];

export default function CustomizationServices() {
  return (
    <section className="py-32 bg-slate-50">
      <Container>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-20">

            <p className="uppercase tracking-[0.2em] text-sm text-blue-600 mb-4">
              Custom Branding Solutions
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Bring Your Brand To Every Gift
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Transform everyday products into memorable brand experiences
              through premium customization and finishing services.
            </p>

          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              delay={index * 0.08}
            >
              <motion.div
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-slate-200
                  bg-white
                  p-10
                  min-h-[260px]
                  hover:shadow-xl
                  hover:bg-sky-400
                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    absolute
                    top-0
                    right-0
                    w-32
                    h-32
                    bg-blue-50
                    rounded-full
                    blur-3xl
                    opacity-60
                    group-hover:bg-sky-400
                    transition-colors
                    duration-300
                  "
                />

                <div className="relative">

                  <div
                    className="
                      w-16
                      h-16
                      rounded-2xl
                      bg-blue-50
                      mb-8
                      flex
                      items-center
                      justify-center
                      group-hover:bg-white/20
                      transition-colors
                      duration-300
                    "
                  >
                    {service.title === "Screen Printing" && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                      </svg>
                    )}
                    {service.title === "Embroidery" && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    )}
                    {service.title === "Laser Engraving" && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {service.title === "Custom Packaging" && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    )}
                  </div>

                  <h3 className="text-3xl font-semibold text-slate-900 mb-5 group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed text-lg group-hover:text-blue-100 transition-colors duration-300">
                    {service.description}
                  </p>

                </div>

              </motion.div>
            </AnimatedSection>
          ))}

        </div>

      </Container>
    </section>
  );
}