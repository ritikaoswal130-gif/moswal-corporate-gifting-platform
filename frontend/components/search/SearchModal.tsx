"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { getCategorySlug } from "@/lib/catalog";
import { useCatalog } from "@/contexts/CatalogContext";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_TERMS = [
  "Bottle",
  "Diary",
  "Gift Set",
  "Pen",
  "T-shirt",
  "Bag",
];

export default function SearchModal({ isOpen, onClose }: Props) {
  const products = useCatalog();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return products
      .filter((p) => {
        const searchable = [
          p.name,
          p.category,
          p.brand,
          p.description,
          p.material,
          p.color,
          p.customization_options,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return searchable.includes(q);
      })
      .slice(0, 6);
  }, [products, query]);

  const suggestions = useMemo(() => {
    if (query.trim()) return [];
    return products
      .filter((p) => POPULAR_TERMS.some((t) => p.name.toLowerCase().includes(t.toLowerCase())))
      .slice(0, 6);
  }, [products, query]);

  const displayItems = query.trim() ? results : suggestions;
  const isEmpty = query.trim() && results.length === 0;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const total = displayItems.length;
      if (total === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = displayItems[selectedIndex];
        if (item) {
          router.push(
            `/products/${getCategorySlug(item.category)}/${item.slug}`
          );
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, displayItems, selectedIndex, router, onClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/20 z-[90]"
            onClick={onClose}
          />

          {/* Compact dropdown */}
          <div className="fixed z-[100] w-full px-4" style={{ top: "80px", left: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mx-auto w-full max-w-[480px] bg-white rounded-xl shadow-xl border border-slate-200/80 overflow-hidden"
            >
              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 shrink-0">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="What are you looking for?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="p-1 rounded-full hover:bg-slate-100 text-slate-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>

              {/* List */}
              <div className="max-h-[320px] overflow-y-auto">
                {/* Empty search state */}
                {!query.trim() && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                      Popular
                    </div>
                    {suggestions.map((product, index) => (
                      <Link
                        key={product.slug}
                        href={`/products/${getCategorySlug(product.category)}/${product.slug}`}
                        onClick={onClose}
                        className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          index === selectedIndex ? "bg-slate-50 text-blue-600" : "text-slate-700 hover:bg-slate-50"
                        }`}
                        onMouseEnter={() => setSelectedIndex(index)}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300 shrink-0">
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.3-4.3" />
                        </svg>
                        <span className="truncate">{product.name}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Search results */}
                {query.trim() && !isEmpty && (
                  <div className="py-1">
                    {displayItems.map((product, index) => (
                      <Link
                        key={product.slug}
                        href={`/products/${getCategorySlug(product.category)}/${product.slug}`}
                        onClick={onClose}
                        className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          index === selectedIndex ? "bg-slate-50 text-blue-600" : "text-slate-700 hover:bg-slate-50"
                        }`}
                        onMouseEnter={() => setSelectedIndex(index)}
                      >
                        <span className="truncate flex-1">{product.name}</span>
                        <span className="text-[11px] text-slate-400 shrink-0">{product.category}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {/* No results */}
                {isEmpty && (
                  <div className="px-4 py-6 text-center text-sm text-slate-400">
                    No results found
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
