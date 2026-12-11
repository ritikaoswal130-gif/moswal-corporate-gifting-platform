import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_PRICES } from "@/lib/features";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductsTabs from "@/components/products/ProductsTabs";
import ProductListClient from "@/components/products/ProductListClient";
import { getPublicProducts } from "@/lib/public-catalog";
import { PRICE_RANGES, getPriceRange, inRange } from "@/lib/price-ranges";
import Link from "next/link";

interface Props { params: Promise<{ range: string }> }

export function generateStaticParams() {
  return PRICE_RANGES.map((r) => ({ range: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { range } = await params;
  const r = getPriceRange(range);
  if (!SHOW_PRICES || !r) return { title: "Not found" };
  return {
    title: `Corporate Gifts ${r.label}`,
    description: `Corporate gifts and promotional products priced ${r.label.replace("Above", "above")} per unit. Bulk orders and custom branding from M Oswal Marketing, Pune.`,
    alternates: { canonical: `/products/price/${range}` },
  };
}

export default async function PriceRangePage({ params }: Props) {
  const { range } = await params;
  const r = getPriceRange(range);
  if (!SHOW_PRICES || !r) notFound();

  const products = (await getPublicProducts()).filter((p) => inRange(p.price_min, r));

  return (
    <section className="py-24 sm:py-32 bg-white min-h-screen">
      <Container>
        <Breadcrumb items={[{ label: "Products", href: "/products" }, { label: "Shop by price", href: "/products/price" }, { label: r.label }]} />
        <div className="mt-6">
          <h1 className="text-4xl font-semibold text-slate-900 mb-6">Products {r.label}</h1>
          <ProductsTabs active="price" />
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {PRICE_RANGES.map((x) => (
            <Link key={x.slug} href={`/products/price/${x.slug}`} aria-current={x.slug === r.slug ? "page" : undefined}
              className={`rounded-full border px-4 py-1.5 text-sm ${x.slug === r.slug ? "border-blue-600 bg-blue-50 text-blue-700 font-medium" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {x.label}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="py-20 text-center text-slate-400">No products in this price range yet.</p>
        ) : (
          <ProductListClient products={products} />
        )}
      </Container>
    </section>
  );
}
