"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type LayoutCard = {
  id: number;
  title: string;
  description: string;
  className: string;
  thumbnail: string;
};

export const LayoutGrid = ({ cards }: { cards: LayoutCard[] }) => {
  const [selected, setSelected] = useState<number | null>(null);

  const toggle = (id: number) => {
    setSelected((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className="
        relative
        mx-auto
        grid
        w-full
        max-w-7xl
        grid-cols-1
        gap-4
        auto-rows-[15rem]
        md:auto-rows-[19rem]
        md:grid-cols-3
        md:gap-5
      "
    >
      {/* Click-away layer */}
      <div
        onClick={() => setSelected(null)}
        className={cn(
          "absolute inset-0 z-20",
          selected ? "pointer-events-auto" : "pointer-events-none"
        )}
      />

      {cards.map((card) => {
        const isOpen = selected === card.id;

        return (
          <div key={card.id} className={cn(card.className, "relative")}>
            <motion.div
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => toggle(card.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggle(card.id);
                }
              }}
              animate={{ scale: isOpen ? 1.015 : 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                `
                  group
                  relative
                  h-full
                  w-full
                  cursor-pointer
                  overflow-hidden
                  rounded-2xl
                  border
                  bg-slate-200
                  outline-none
                  transition-all
                  duration-300
                `,
                isOpen
                  ? "z-30 border-blue-400 shadow-2xl ring-2 ring-blue-500/25"
                  : `
                      z-10
                      border-slate-200
                      shadow-sm
                      hover:-translate-y-1.5
                      hover:border-blue-300
                      hover:shadow-xl
                      focus-visible:-translate-y-1.5
                      focus-visible:ring-2
                      focus-visible:ring-blue-500
                    `
              )}
            >
              {/* Image */}
              <img
                src={card.thumbnail}
                alt={card.title}
                loading="lazy"
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out",
                  isOpen ? "scale-105" : "group-hover:scale-105"
                )}
              />

              {/* Tint */}
              <div
                className={cn(
                  "absolute inset-0 transition-colors duration-300",
                  isOpen
                    ? "bg-slate-950/80"
                    : "bg-slate-950/45 group-hover:bg-slate-950/60"
                )}
              />

              {/* Heading — always visible */}
              <AnimatePresence initial={false}>
                {!isOpen && (
                  <motion.div
                    key="heading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-x-0 bottom-0 z-10 p-5"
                  >
                    <h3 className="text-lg font-semibold leading-tight text-white drop-shadow-md md:text-xl">
                      {card.title}
                    </h3>

                    {/* Subtle hover cue — a line that grows */}
                    <span className="mt-2 block h-[2px] w-8 rounded-full bg-blue-400 transition-all duration-300 group-hover:w-16" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expanded content — stays inside this cell */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="absolute inset-0 z-10 flex flex-col justify-center overflow-y-auto p-6 md:p-8"
                  >
                    <h3 className="text-xl font-semibold leading-tight text-white md:text-2xl">
                      {card.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-200 md:text-base">
                      {card.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Corner indicator */}
              <div
                className={cn(
                  `
                    absolute
                    right-4
                    top-4
                    z-20
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    transition-all
                    duration-300
                  `,
                  isOpen
                    ? "rotate-45 bg-white text-slate-900"
                    : "bg-white/15 text-white opacity-0 backdrop-blur-sm group-hover:opacity-100"
                )}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};