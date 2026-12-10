"use client";

import Container from "@/components/ui/Container";
import { LayoutGrid, type LayoutCard } from "@/components/ui/layout-grid";

const cards: LayoutCard[] = [
  {
    id: 1,
    title: "Screen Printing",
    description:
      "Ideal for t-shirts, bags and promotional merchandise with vibrant logo placement.",
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Embroidery",
    description:
      "Premium stitched branding for apparel, caps, jackets and uniforms.",
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Laser Engraving",
    description:
      "Permanent branding solution for metal bottles, pens and executive gifts.",
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Custom Packaging",
    description:
      "Branded gift boxes, welcome kits and presentation packaging.",
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Corporate Welcome Kits",
    description:
      "Employee onboarding kits customized with company branding.",
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Bulk Event Merchandise",
    description:
      "Conference kits, event giveaways and promotional branding solutions.",
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function CustomizationPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[#f8fafc] py-24">
        <Container>
          <div className="max-w-4xl">
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-blue-600">
              Custom Branding Solutions
            </p>

            <h1 className="text-5xl font-semibold leading-tight text-slate-900 md:text-6xl">
              Make Every Gift Reflect Your Brand
            </h1>

            <p className="mt-8 text-xl leading-relaxed text-slate-600">
              From logo printing to premium packaging, we help businesses create
              memorable gifting experiences.
            </p>
          </div>
        </Container>
      </section>

      {/* Layout Grid Section */}
      <section className="bg-[#eaf0f6] py-16 lg:py-24">
        <Container>
          <div className="mb-10 lg:mb-14">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Services at a Glance
            </h2>
          </div>

          <LayoutGrid cards={cards} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-semibold text-slate-900">
              Need a Customized Corporate Gifting Solution?
            </h2>

            <p className="mb-10 text-lg text-slate-600">
              Tell us your requirements and we&apos;ll help create a gifting
              solution tailored to your brand.
            </p>

            <a
              href="/request-quote"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Request Quote
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}