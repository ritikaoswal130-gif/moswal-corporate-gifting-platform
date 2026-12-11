"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "@/components/ui/static-motion";

export default function FinalCTA() {
  return (
    <section className="py-32 bg-slate-900 overflow-hidden relative">

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_55%)]
        "
      />

      <Container>

        <AnimatedSection>
          <div
            className="
              relative
              max-w-5xl
              mx-auto
              text-center
            "
          >

            <p
              className="
                uppercase
                tracking-[0.2em]
                text-sm
                text-blue-400
                mb-6
              "
            >
              Let's Build Something Memorable
            </p>

            <h2
              className="
                text-4xl
                md:text-6xl
                font-semibold
                text-white
                leading-tight
              "
            >
              Ready To Elevate Your
              <span className="block">
                Corporate Gifting Experience?
              </span>
            </h2>

            <p
              className="
                mt-8
                text-lg
                text-slate-300
                max-w-3xl
                mx-auto
                leading-relaxed
              "
            >
              From employee gifting and onboarding kits to
              premium client gifts and event merchandise,
              our team helps businesses create impactful
              branded experiences at scale.
            </p>

            <div
              className="
                flex
                flex-wrap
                justify-center
                gap-4
                mt-12
              "
            >
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  font-medium
                  transition-all
                "
              >
                Request A Quote
              </motion.button>

              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="
                  border
                  border-slate-600
                  hover:border-slate-400
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  font-medium
                  transition-all
                "
              >
                Talk To Our Team
              </motion.button>
            </div>

            <div
              className="
                mt-14
                flex
                flex-wrap
                justify-center
                gap-10
                text-slate-400
                text-sm
              "
            >
              <span>Pan India Delivery</span>
              <span>Bulk Orders</span>
              <span>Custom Branding</span>
              <span>Dedicated Support</span>
            </div>

          </div>
        </AnimatedSection>

      </Container>
    </section>
  );
}