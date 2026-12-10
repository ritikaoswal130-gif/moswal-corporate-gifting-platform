"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-white py-32">
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="text-[8rem] lg:text-[10rem] font-bold text-slate-100 leading-none select-none">
                404
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight -mt-12 lg:-mt-16 relative z-10">
              Page Not Found
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="mt-4 text-slate-600 text-base lg:text-lg leading-relaxed">
              The page you are looking for might have been moved, renamed, or is temporarily unavailable.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
              <Link
                href="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-medium transition-all duration-300 text-center text-sm lg:text-base"
              >
                Back to Home
              </Link>

              <Link
                href="/products"
                className="border border-slate-300 hover:bg-slate-50 text-slate-900 px-7 py-3.5 rounded-xl font-medium transition-all duration-300 text-center text-sm lg:text-base"
              >
                Browse Products
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="mt-14 pt-10 border-t border-slate-100">
              <p className="text-sm text-slate-400">
                Need help?{" "}
                <Link
                  href="/request-quote"
                  className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Contact our team
                </Link>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}