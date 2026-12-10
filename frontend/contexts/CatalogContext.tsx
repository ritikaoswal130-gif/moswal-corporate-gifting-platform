"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { readyProducts } from "@/lib/catalog";
import type { CatalogProduct } from "@/types/product";

const CatalogContext = createContext<CatalogProduct[]>(readyProducts);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CatalogProduct[]>(readyProducts);

  useEffect(() => {
    fetch("/api/catalog")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (Array.isArray(data?.products)) setProducts(data.products);
      })
      .catch(() => undefined);
  }, []);

  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}
