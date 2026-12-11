import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOW_PRICES } from "@/lib/features";
import Container from "@/components/ui/Container";
import ProductsTabs from "@/components/products/ProductsTabs";
import { getPublicProducts } from "@/lib/public-catalog";
import { PRICE_RANGES, inRange } from "@/lib/price-ranges";

export const metadata: Metadata = {
  title: "Shop Corporate Gifts by Price",
  description: "Browse corporate gifts and promotional products by budget, from under ₹200 to above ₹3,000, with bulk and custom branding options.",
  alternates: { canonical: "/products/price" },
};

export default async function ShopByPricePage() {
  if (!SHOW_PRICES) notFound();
  const products = await getPublicProducts();
  const unpriced = products.filter((p) => p.price_min == null).length;

  return (
    <section className="py-24 lg:py-32 bg-white min-h-screen">
      <Container>
        <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">Shop by price</h1>
        <p className="mt-4 mb-8 text-slate-600 max-w-2xl text-base lg:text-lg">
          Pick your budget per unit. Prices are starting prices; the final quotation depends on quantity and branding.
        </p>
        <ProductsTabs active="price" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PRICE_RANGES.map((r) => {
            const count = products.filter((p) => inRange(p.price_min, r)).length;
            return (
              <Link key={r.slug} href={`/products/price/${r.slug}`}
                className="group block rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-7 transition-all hover:border-blue-300 hover:shadow-lg">
                <p className="text-lg sm:text-2xl font-semibold text-slate-900 group-hover:text-blue-700">{r.label}</p>
                <p className="mt-2 text-sm text-slate-500">{count} product{count !== 1 ? "s" : ""}</p>
                <span className="mt-6 inline-block text-sm font-medium text-blue-600">View products →</span>
              </Link>
            );
          })}
        </div>

        {unpriced > 0 && (
          <p className="mt-10 text-sm text-slate-400">
            {unpriced} more products are available on request. <Link href="/request-quote" className="text-blue-600 hover:underline">Request a quote</Link> for pricing.
          </p>
        )}
      </Container>
    </section>
  );
}
