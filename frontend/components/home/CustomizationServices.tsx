"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "@/components/ui/static-motion";

import { Printer, Shirt, PenLine, Package, type LucideIcon } from "lucide-react";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "Screen Printing": Printer,
  Embroidery: Shirt,
  "Laser Engraving": PenLine,
  "Custom Packaging": Package,
};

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
                    {(() => { const Icon = SERVICE_ICONS[service.title] ?? Package; return <Icon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} aria-hidden="true" />; })()}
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