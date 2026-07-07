"use client";

import Container from "../ui/Container";
import Link from "next/link";

export default function ProductDetails() {
  return (
    <section className="py-24 bg-white min-h-screen">
      <Container>

        <div className="grid lg:grid-cols-2 gap-16">

          <div>
            <div className="aspect-square rounded-3xl bg-slate-100 mb-4" />

            <div className="grid grid-cols-4 gap-4">
              <div className="aspect-square rounded-2xl bg-slate-100" />
              <div className="aspect-square rounded-2xl bg-slate-100" />
              <div className="aspect-square rounded-2xl bg-slate-100" />
              <div className="aspect-square rounded-2xl bg-slate-100" />
            </div>
          </div>

          <div>

            <p className="text-blue-600 font-medium mb-4">
              Drinkware
            </p>

            <h1 className="text-5xl font-semibold text-slate-900">
              Premium Water Bottle
            </h1>

            <p className="mt-8 text-slate-600 leading-relaxed text-lg">
              Premium stainless steel bottle suitable for employee gifting,
              corporate events, onboarding kits and promotional campaigns.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex justify-between border-b pb-4">
                <span>MOQ</span>
                <span className="font-medium">
                  50 Units
                </span>
              </div>

              <div className="flex justify-between border-b pb-4">
                <span>Branding</span>
                <span className="font-medium">
                  Laser Engraving
                </span>
              </div>

              <div className="flex justify-between border-b pb-4">
                <span>Delivery</span>
                 <div className="mt-12">

                <h3 className="text-2xl font-semibold mb-6">
                   Available Customizations
                </h3>

                <div className="flex flex-wrap gap-3">

                <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full">
                 Screen Printing
                </span>

                <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full">
                 Laser Engraving
                </span>

                <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full">
                 Custom Packaging
                </span>

                </div>

                </div>
                <span className="font-medium">
                  Pan India
                </span>
              </div>

            </div>

            <div className="flex gap-4 mt-12">

              <button
                className="
                  bg-blue-600
                  text-white
                  px-8
                  py-4
                  rounded-xl
                "
              >
                

<Link
  href="/request-quote"
  className="..."
>
  Request Quote
</Link>
              </button>

              <button
                className="
                  border
                  border-slate-300
                  px-8
                  py-4
                  rounded-xl
                "
              >
                Contact Team
              </button>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
<section className="mt-32">

  <h2 className="text-3xl font-semibold mb-10">
    Related Products
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="
          border
          border-slate-200
          rounded-3xl
          overflow-hidden
        "
      >
        <div className="h-48 bg-slate-100" />

        <div className="p-6">
          <h3 className="font-semibold">
            Related Product
          </h3>
        </div>
      </div>
    ))}

  </div>

</section>