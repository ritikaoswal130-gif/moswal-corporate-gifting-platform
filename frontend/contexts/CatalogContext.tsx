"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CatalogProduct } from "@/types/product";

const CatalogContext = createContext<CatalogProduct[]>([]);

/** Products are loaded on the server (see app/layout.tsx) and shared with client components. */
export function CatalogProvider({ children, products }: { children: ReactNode; products: CatalogProduct[] }) {
  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}
