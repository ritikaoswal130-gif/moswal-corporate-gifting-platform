"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
  { name: "Atmus", logo: "/logos/atmus.png" },
  { name: "Adalvo", logo: "/logos/adalvo.png" },
  { name: "Valvoline", logo: "/logos/valvoline.png" },
  { name: "Endurance", logo: "/logos/endurance.png" },
  { name: "Tata Autocomp", logo: "/logos/tata_autocomp.png" },
  { name: "Capita", logo: "/logos/capita.png" },
  { name: "Wabtec", logo: "/logos/wabtec.png" },
];

export default function ClientLogos() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-32">
      <Container>
        <AnimatedSection>
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">
              Trusted By Businesses
            </p>

            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
              Supporting Corporate Gifting Across Industries
            </h2>
          </div>
        </AnimatedSection>

        <div className="relative overflow-hidden">
  <motion.div
    animate={{ x: ["0%", "-50%"] }}
    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
    className="
      flex w-max gap-6
      [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]
      [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]
    "
  >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="
                  flex
                  h-[110px]
                  min-w-[220px]
                  items-center
                  justify-center
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  px-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-md
                "
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={140}
                  height={48}
                  className="
                    h-10
                    w-auto
                    max-w-[140px]
                    object-contain
                    transition-all
                    duration-300
                    hover:opacity-100
                    
                  "
                />
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}