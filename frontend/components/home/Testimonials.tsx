"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Client Name",
    company: "Manufacturing Company",
    review:
      "The entire gifting process was seamless. The quality, customization and delivery exceeded our expectations.",
  },
  {
    name: "Client Name",
    company: "Technology Company",
    review:
      "Professional support, excellent branding quality and timely execution for our employee gifting program.",
  },
  {
    name: "Client Name",
    company: "Corporate Enterprise",
    review:
      "Reliable partner for bulk gifting requirements. The team ensured everything was delivered exactly as promised.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-white">
      <Container>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-20">

            <p className="uppercase tracking-[0.2em] text-sm text-blue-600 mb-4">
              Client Testimonials
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Trusted By Businesses Across Industries
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Delivering memorable gifting experiences through quality,
              customization and dependable service.
            </p>

          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (
            <AnimatedSection
              key={index}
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
                  bg-slate-50
                  border
                  border-slate-200
                  rounded-[32px]
                  p-8
                  min-h-[320px]
                  flex
                  flex-col
                  justify-between
                  hover:shadow-lg
                  transition-all
                  duration-300
                "
              >
                <div>

                  <div
                    className="
                      text-5xl
                      font-light
                      text-blue-200
                      leading-none
                      mb-6
                    "
                  >
                    "
                  </div>

                  <p className="text-slate-600 leading-relaxed">
                    {testimonial.review}
                  </p>

                </div>

                <div className="mt-10">

                  <h4 className="font-semibold text-slate-900">
                    {testimonial.name}
                  </h4>

                  <p className="text-sm text-slate-500 mt-1">
                    {testimonial.company}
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