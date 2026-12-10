import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  getProductBySlugAndCategory,
  getCategorySlug,
  getRelatedProducts,
  getCategoryNameFromSlug,
} from "@/lib/catalog";
import Link from "next/link";
import { getPublicProducts } from "@/lib/public-catalog";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const products = await getPublicProducts();
  const product = getProductBySlugAndCategory(category, slug, products);

  if (!product) {
    notFound();
  }

  const categoryName = getCategoryNameFromSlug(category, products) || product.category;
  const related = getRelatedProducts(product, 3, products);

  return (
    <section className="py-24 bg-white min-h-screen">
      <Container>
        <Breadcrumb
          items={[
            { label: "Products", href: "/products" },
            { label: categoryName, href: `/products/${category}` },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-16 mt-8">
          {/* Image */}
          <div>
            <div className="aspect-square rounded-3xl bg-slate-100 overflow-hidden relative">
              {product.image_path ? (
                <img
                  src={product.image_path}  // already has /products/ prefix
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  {product.name}
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-blue-600 font-medium mb-4">
              {product.brand || categoryName}
            </p>

            <h1 className="text-5xl font-semibold text-slate-900">
              {product.name}
            </h1>

            <p className="mt-8 text-slate-600 leading-relaxed text-lg">
              {product.description || product.short_description}
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex justify-between border-b pb-4">
                <span className="text-slate-600">MOQ</span>
                <span className="font-medium">{product.moq} Units</span>
              </div>

              {product.material && (
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-600">Material</span>
                  <span className="font-medium">{product.material}</span>
                </div>
              )}

              {product.color && (
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-600">Color Options</span>
                  <span className="font-medium">{product.color}</span>
                </div>
              )}

              {product.dimensions && (
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-600">Dimensions</span>
                  <span className="font-medium">{product.dimensions}</span>
                </div>
              )}

              <div className="flex justify-between border-b pb-4">
                <span className="text-slate-600">Delivery</span>
                <span className="font-medium">Pan India</span>
              </div>
            </div>

            {product.customization_options && (
              <div className="mt-10">
                <h3 className="text-2xl font-semibold mb-6">
                  Available Customizations
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.customization_options
                    .split(/,|\/|\|/)
                    .map((opt) => opt.trim())
                    .filter(Boolean)
                    .map((opt) => (
                      <span
                        key={opt}
                        className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm"
                      >
                        {opt}
                      </span>
                    ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-12">
              <Link
                href="/request-quote"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 text-center"
              >
                Request Quote
              </Link>
              <button className="border border-slate-300 hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-xl font-medium transition-all duration-300">
                Contact Team
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-32">
            <h2 className="text-3xl font-semibold mb-10">Related Products</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${getCategorySlug(item.category)}/${item.slug}`}
                  className="block group border border-slate-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-48 bg-slate-100 relative overflow-hidden">
                    {item.image_path ? (
                      <img
                        src={item.image_path}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                        {item.name}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      MOQ {item.moq}+
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </section>
  );
}
