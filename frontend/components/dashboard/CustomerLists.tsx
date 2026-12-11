"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { SHOW_PRICES } from "@/lib/features";
import { formatINR } from "@/lib/price-ranges";

interface Item { product: { id: string; name: string; slug: string; price_min: string | null; category: { name: string; slug: string }; images: { url: string }[] } }

function Row({ title, empty, items }: { title: string; empty: string; items: Item[] | null }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">{title}</h2>
      {items === null ? <p className="text-slate-400">Loading…</p> : items.length === 0 ? (
        <p className="text-slate-500">{empty} <Link href="/products" className="text-blue-600 hover:underline">Browse products</Link></p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 8).map(({ product: p }) => (
            <li key={p.id}>
              <Link href={`/products/${p.category.slug}/${p.slug}`} className="block group">
                <div className="aspect-square overflow-hidden rounded-xl bg-slate-100">
                  {p.images[0] && <img src={p.images[0].url.replace("/upload/", "/upload/f_auto,q_auto,w_300/")} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />}
                </div>
                <p className="mt-2 line-clamp-2 text-sm font-medium text-slate-900 group-hover:text-blue-600">{p.name}</p>
                {SHOW_PRICES && <p className="text-xs text-slate-500">{p.price_min ? `From ${formatINR(Number(p.price_min))}` : "Price on request"}</p>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function CustomerLists() {
  const [views, setViews] = useState<Item[] | null>(null);
  const [saved, setSaved] = useState<Item[] | null>(null);

  useEffect(() => {
    apiFetch("/me/favorites").then((r) => setSaved(r.data)).catch(() => setSaved([]));
    apiFetch("/me/views").then((r) => setViews(r.data)).catch(() => setViews([]));
  }, []);

  return (
    <div className="mt-8 space-y-8">
      <Row title="Saved products" empty="Nothing saved yet." items={saved} />
      <Row title="Recently viewed" empty="Products you look at will appear here." items={views} />
    </div>
  );
}
