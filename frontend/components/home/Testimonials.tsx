"use client";

import { useState, useEffect } from "react";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "TechFlow Solutions",
    review:
      "We ordered 500 custom-engraved power banks for our annual conference. The attention to detail was exceptional—every logo aligned perfectly, packaging was pristine, and delivery arrived three days ahead of schedule. Our clients were genuinely impressed.",
  },
  {
    name: "David Chen",
    company: "GreenLeaf Industries",
    review:
      "As a manufacturing firm, we needed bulk corporate gifts that reflected our sustainability values. Their eco-friendly packaging combined with premium embroidery gave our holiday campaign a polished, professional edge.ROI on brand recall increased by 40% this quarter.",
  },
  {
    name: "Aisha Patel",
    company: "Meridian Finance Group",
    review:
      "From initial design consultation to final QC checks, the process was transparent and collaborative. They sourced sustainable materials for our client welcome kits that aligned perfectly with our ESG commitments. Exceptional vendor management throughout.",
  },
  {
    name: "Marcus Thompson",
    company: "Nexus Creative Agency",
    review:
      "We've partnered with them for four consecutive years of employee anniversary programs. The consistency in quality—whether it's screen-printed hoodies or laser-etched notebooks—is remarkable. They truly understand brand continuity at scale.",
  },
  {
    name: "Elena Rodriguez",
    company: "Summit Hospitality Corp",
    review:
      "Managing VIP guest amenities across 12 properties requires precision and reliability. Their customized leather portfolios and monogrammed amenity kits elevated our guest experience scores significantly. A trustworthy extension of our own operations team.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="relative py-32 overflow-hidden">
      
      {/* Cool Mesh Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50/80 to-indigo-100/60" />
      
      {/* Floating Blur Blobs (depth layer) */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400/30 rounded-full mix-blend-multiply filter blur-[120px] animate-pulse opacity-70" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/25 rounded-full mix-blend-multiply filter blur-[120px] animate-pulse animation-delay-2000 opacity-60" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-300/20 rounded-full filter blur-[150px] opacity-50" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(15 23 42 / 1) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <Container className="relative z-10">

        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-20">

            <p className="uppercase tracking-[0.2em] text-sm font-medium text-blue-600 mb-4">
              Client Testimonials
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Trusted By Businesses Across Industries
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Delivering memorable gifting experiences through quality,
              customization and dependable service that scales with your ambitions.
            </p>

          </div>
        </AnimatedSection>

        <AnimatedSection>

          {/* Stack Container */}
          <div className="relative max-w-2xl mx-auto h-[420px]">

            {testimonials.map((testimonial, index) => {
              const position =
                (index - activeIndex + testimonials.length) %
                testimonials.length;

              return (
                <motion.div
                  key={index}
                  onClick={position === 0 ? handleNext : undefined}
                  animate={{
                    y: position * 28,
                    scale: 1 - position * 0.04,
                    rotateX: position * -2,
                    opacity: 
                      position === 0 ? 1 
                      : position === 1 ? 0.75 
                      : Math.max(0.3, 0.5 - position * 0.15),
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1], // custom ease-out curve
                  }}
                  style={{
                    zIndex: testimonials.length - position,
                    transformPerspective: 800,
                  }}
                  className={`
                    absolute
                    inset-x-0
                    top-0
                    rounded-[32px]
                    p-8 md:p-10
                    min-h-[320px]
                    flex
                    flex-col
                    justify-between
                    backdrop-blur-xl
                    border
                    shadow-lg
                    cursor-pointer
                    transition-shadow
                    duration-300
                    ${
                      position === 0
                        ? "bg-white/85 border-white/60 shadow-2xl shadow-blue-900/10 hover:shadow-blue-500/20 hover:bg-white/95"
                        : position === 1
                        ? "bg-white/65 border-white/40"
                        : "bg-white/40 border-white/20"
                    }
                  `}
                >
                  <div>

                    {/* Quote Mark */}
                    <div
                      className="
                        text-7xl
                        font-serif
                        leading-none
                        mb-6
                        select-none
                        bg-gradient-to-b from-blue-300 to-blue-500
                        bg-clip-text
                        text-transparent
                      "
                      style={{ 
                        fontFamily: 'Georgia, serif',
                        lineHeight: '0.8',
                        height: '48px',
                        overflow: 'visible'
                      }}
                    >
                      "
                    </div>

                    <p className={`
                      leading-relaxed
                      text-sm
                      md:text-base
                      transition-colors
                      duration-300
                      ${position === 0 ? "text-slate-700 font-medium" : "text-slate-500"}
                    `}>
                      {testimonial.review}
                    </p>

                  </div>

                  {/* Author Footer */}
                  <div className="mt-8 pt-6 border-t border-slate-200/50">

                    <h4 className={`font-semibold tracking-tight transition-colors duration-300 ${position === 0 ? "text-slate-900 text-base" : "text-slate-700"}`}>
                      {testimonial.name}
                    </h4>

                    <p className="text-xs mt-1.5 text-blue-600 font-medium uppercase tracking-wide">
                      {testimonial.company}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center items-center gap-2 mt-14">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`
                  h-2.5 rounded-full
                  transition-all
                  duration-500
                  ease-out
                  ${
                    index === activeIndex
                      ? "w-10 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/30"
                      : "w-2.5 bg-slate-300/80 hover:bg-slate-400 hover:scale-110"
                  }
                `}
              />
            ))}
          </div>

          {/* Keyboard hint */}
          <p className="text-center mt-6 text-xs text-slate-400 select-none">
          </p>

        </AnimatedSection>

      </Container>
    </section>
  );
}