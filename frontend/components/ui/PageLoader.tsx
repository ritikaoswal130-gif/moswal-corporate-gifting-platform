"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface Props {
  children: React.ReactNode;
}

export default function PageLoader({ children }: Props) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            {/* Grid of squares */}
            <div className="grid grid-cols-5 gap-2 mb-10">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 0,
                    x: (Math.random() - 0.5) * 200,
                    y: (Math.random() - 0.5) * 200,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.03,
                    ease: "easeOut",
                  }}
                  className="w-3 h-3 lg:w-4 lg:h-4 rounded-sm bg-blue-600"
                />
              ))}
            </div>

            {/* Brand text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-lg font-semibold text-slate-900 tracking-tight">
                M. OSWAL MARKETING
              </p>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-[0.2em]">
                we have a massive catalog loading
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="mt-6 w-40 h-[2px] bg-slate-100 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="h-full bg-blue-600 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Always rendered so search engines and slow connections get real content; the splash overlays it. */}
      {children}
    </>
  );
}