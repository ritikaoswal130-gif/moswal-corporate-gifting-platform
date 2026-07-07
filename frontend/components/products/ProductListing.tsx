"use client";

import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Premium Water Bottle",
    category: "Drinkware",
    moq: 50,
    branding: true,
  },
  {
    id: 2,
    name: "Corporate Polo T-Shirt",
    category: "Apparel",
    moq: 100,
    branding: true,
  },
  {
    id: 3,
    name: "Executive Gift Set",
    category: "Gift Sets",
    moq: 25,
    branding: true,
  },
  {
    id: 4,
    name: "Wireless Power Bank",
    category: "Tech Gifts",
    moq: 50,
    branding: true,
  },
];

export default function ProductListing() {
  return (
    <section className="py-32 bg-white min-h-screen">
      <Container>

        <AnimatedSection>
          <div className="mb-16">
            <h1 className="text-5xl font-semibold text-slate-900">
              Corporate Gifts Collection
            </h1>

            <p className="mt-4 text-slate-600 max-w-2xl">
              Browse our wide range of corporate gifting solutions
              designed for employees, clients, events and brand promotions.
            </p>
            
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">

          {/* Filters */}

          <div
            className="
              border
              border-slate-200
              rounded-3xl
              p-6
              h-fit
              sticky
              top-28
            "
          >
            <h3 className="font-semibold text-xl mb-6">
              Filters
            </h3>

            <div className="space-y-3">
              <label className="block">
                <input type="checkbox" /> Drinkware
              </label>

              <label className="block">
                <input type="checkbox" /> Apparel
              </label>

              <label className="block">
                <input type="checkbox" /> Tech Gifts
              </label>

              <label className="block">
                <input type="checkbox" /> Gift Sets
              </label>

              <label className="block">
                <input type="checkbox" /> Eco Friendly
              </label>
            </div>
          </div>

          {/* Products */}

          <div>

            <input
              placeholder="Search products..."
              className="
                w-full
                border
                border-slate-200
                rounded-2xl
                px-5
                py-4
                mb-8
                outline-none
              "
            />

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

              {products.map((product) => (
                <div
                  key={product.id}
                  className="
                    border
                    border-slate-200
                    rounded-3xl
                    overflow-hidden
                    hover:shadow-lg
                    transition-all
                    duration-300
                  "
                >
                  <div
                    className="
                    h-56
                    bg-gradient-to-br
                    from-slate-100
                    to-slate-200
                    flex
                    items-center
                    justify-center
                    "
                    >
                    <span className="text-slate-400 text-sm">
                      Product Image
                    </span>
                    </div>
                  <div className="p-6">

                    <p className="text-sm text-blue-600 mb-2">
                      {product.category}
                    </p>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {product.name}
                    </h3>

                  <div className="flex gap-2 mt-4">

                     <span
                      className="
                      text-xs
                      bg-blue-50
                      text-blue-600
                      px-3
                      py-1
                      rounded-full
                      "
                      >
                      MOQ {product.moq}+
                     </span>

                    {product.branding && (
                     <span
                       className="
                       text-xs
                       bg-slate-100
                       text-slate-700
                       px-3
                       py-1
                       rounded-full
                       "
                    >
                     Custom Branding
                     </span>
                    )}

                     </div>

<Link
  href="/products/premium-water-bottle"
  className="
    mt-6
    inline-block
    bg-blue-600
    text-white
    px-5
    py-3
    rounded-xl
  "
>
  View Details
</Link>

                  </div>
                </div>
              ))}

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}