"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    title: "35+ Years Experience",
    description:
      "Serving businesses with reliable corporate gifting solutions since 1989.",
  },
  {
    number: "02",
    title: "Bulk Order Expertise",
    description:
      "Competitive pricing and streamlined execution for high-volume requirements.",
  },
  {
    number: "03",
    title: "Pan India Delivery",
    description:
      "Efficient fulfillment and logistics support across India.",
  },
  {
    number: "04",
    title: "Custom Branding",
    description:
      "Screen printing, embroidery, laser engraving and premium packaging.",
  },
  {
    number: "05",
    title: "Dedicated Support",
    description:
      "Personalized assistance from enquiry to final delivery.",
  },
  {
    number: "06",
    title: "Reliable Fulfillment",
    description:
      "Consistent quality control and on-time execution for corporate orders.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-white">
      <Container>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="uppercase tracking-[0.2em] text-sm text-blue-600 mb-4">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Trusted Corporate Gifting Partner Since 1989
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Combining decades of experience, customization expertise
              and dependable fulfillment to help businesses create
              memorable gifting experiences.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">

          {features.map((feature, index) => (
            <AnimatedSection key={feature.number} delay={index * 0.05}>
              <motion.div
                whileHover={{
                  y: -4,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="
                  group
                  border
                  border-slate-200
                  rounded-[32px]
                  p-8
                  bg-white
                  hover:shadow-lg
                  transition-all
                  duration-300
                "
              >
                <div className="flex items-start gap-6">

                  <div
                    className="
                      w-16
                      h-16
                      rounded-2xl
                      bg-blue-50
                      flex
                      items-center
                      justify-center
                      text-blue-600
                      font-semibold
                    "
                  >
                    {feature.number}
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            </AnimatedSection>
          ))}

        </div>

      </Container>
    </section>
  );
}