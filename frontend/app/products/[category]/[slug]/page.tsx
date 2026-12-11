import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductCard from "@/components/products/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import ProductActions from "@/components/products/ProductActions";
import ReviewsSection from "@/components/products/ReviewsSection";
import StarRating from "@/components/products/StarRating";
import { getCategorySlug } from "@/lib/catalog";
import { getProductDetail } from "@/lib/public-catalog";
import { SHOW_PRICES } from "@/lib/features";
import { priceText } from "@/lib/price-ranges";
import { SITE_URL, business } from "@/lib/business";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const data = await getProductDetail(slug);
  if (!data || getCategorySlug(data.product.category) !== category) return { title: "Product not found" };
  const p = data.product;
  const price = SHOW_PRICES ? priceText(p) : null;
  const description = clip(
    `${p.short_description || p.description || `${p.name} for corporate gifting.`}${price ? ` ${price}.` : ""} Bulk orders and custom branding from M Oswal Marketing, Pune.`,
    158
  );
  return {
    title: `${p.name} | ${p.category}`,
    description,
    alternates: { canonical: `/products/${category}/${slug}` },
    openGraph: { title: p.name, description, type: "website", images: p.image_path ? [{ url: p.image_path, alt: p.name }] : undefined },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const data = await getProductDetail(slug);
  if (!data || getCategorySlug(data.product.category) !== category) notFound();

  const { product, related } = data;
  const price = SHOW_PRICES ? priceText(product) : null;
  const options = product.customization_options.split(/,|\/|\|/).map((o) => o.trim()).filter(Boolean);
  const url = `${SITE_URL}/products/${category}/${slug}`;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.short_description || undefined,
    image: product.images.map((i) => i.url),
    sku: product.slug,
    category: product.category,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : { "@type": "Organization", name: business.name },
    url,
  };
  if (SHOW_PRICES && product.price_min != null) {
    jsonLd.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: product.price_min,
      highPrice: product.price_max ?? product.price_min,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: business.name },
      url,
    };
  }
  if (product.review_count) {
    jsonLd.aggregateRating = { "@type": "AggregateRating", ratingValue: product.avg_rating, reviewCount: product.review_count };
  }

  const rows: [string, string | undefined][] = [
    ["Minimum order", `${product.moq} units`],
    ["Material", product.material],
    ["Colour options", product.color],
    ["Capacity", product.capacity],
    ["Dimensions", product.dimensions],
    ...product.specifications.map((s): [string, string] => [s.key, s.value]),
    ["Delivery", "Pan India"],
  ];

  return (
    <section className="py-24 pb-28 lg:pb-24 bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Container>
        <Breadcrumb
          items={[
            { label: "Products", href: "/products" },
            { label: product.category, href: `/products/${category}` },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mt-6 lg:mt-8">
          <ProductGallery images={product.images} name={product.name} />

          <div>
            <p className="text-blue-600 font-medium mb-4">{product.brand || product.category}</p>
            <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900">{product.name}</h1>

            <div className="mt-4"><StarRating value={product.avg_rating ?? 0} count={product.review_count} size={18} /></div>

            {SHOW_PRICES ? (
              <>
                <p className={`mt-6 text-3xl font-semibold ${price ? "text-slate-900" : "text-slate-400 text-xl"}`}>{price ?? "Price on request"}</p>
                <p className="mt-1 text-sm text-slate-400">Indicative price. The final quotation depends on quantity and branding.</p>
              </>
            ) : (
              <p className="mt-6 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">Get a quotation for your quantity</p>
            )}

            {(product.description || product.short_description) && (
              <p className="mt-8 text-slate-600 leading-relaxed text-lg whitespace-pre-line">{product.description || product.short_description}</p>
            )}

            <dl className="mt-10 space-y-5">
              {rows.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b pb-4">
                  <dt className="text-slate-600">{k}</dt>
                  <dd className="font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>

            {options.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl font-semibold mb-6">Available Customizations</h2>
                <div className="flex flex-wrap gap-3">
                  {options.map((opt) => (
                    <span key={opt} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm">{opt}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="hidden lg:flex flex-wrap gap-4 mt-12">
              <Link href="/request-quote" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 text-center">
                Request Quote
              </Link>
              <Link href="/contact" className="border border-slate-300 hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-xl font-medium transition-all duration-300">
                Contact Team
              </Link>
              {product.id && <ProductActions productId={product.id} />}
            </div>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
          <Link href="/request-quote" className="flex-1 rounded-xl bg-blue-600 px-4 py-3.5 text-center text-sm font-medium text-white">Request Quote</Link>
          {product.id && <ProductActions productId={product.id} />}
        </div>

        {product.id && <ReviewsSection productId={product.id} avg={product.avg_rating ?? 0} count={product.review_count ?? 0} />}

        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="text-3xl font-semibold mb-10">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
              {related.slice(0, 3).map((item) => <ProductCard key={item.slug} product={item} />)}
            </div>
          </section>
        )}
      </Container>
    </section>
  );
}
