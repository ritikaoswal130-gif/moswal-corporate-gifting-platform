import Container from "@/components/ui/Container";

const services = [
  {
    title: "Screen Printing",
    description:
      "Ideal for t-shirts, bags and promotional merchandise with vibrant logo placement.",
  },
  {
    title: "Embroidery",
    description:
      "Premium stitched branding for apparel, caps, jackets and uniforms.",
  },
  {
    title: "Laser Engraving",
    description:
      "Permanent branding solution for metal bottles, pens and executive gifts.",
  },
  {
    title: "Custom Packaging",
    description:
      "Branded gift boxes, welcome kits and presentation packaging.",
  },
  {
    title: "Corporate Welcome Kits",
    description:
      "Employee onboarding kits customized with company branding.",
  },
  {
    title: "Bulk Event Merchandise",
    description:
      "Conference kits, event giveaways and promotional branding solutions.",
  },
];

export default function CustomizationPage() {
  return (
    <main>

      <section className="py-24 bg-slate-50">
        <Container>

          <div className="max-w-4xl">
            <p className="uppercase tracking-[0.25em] text-blue-600 text-sm mb-4">
              Custom Branding Solutions
            </p>

            <h1 className="text-5xl md:text-6xl font-semibold text-slate-900">
              Make Every Gift Reflect Your Brand
            </h1>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed">
              From logo printing to premium packaging,
              we help businesses create memorable gifting experiences.
            </p>
          </div>

        </Container>
      </section>

      <section className="py-24">
        <Container>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service) => (
              <div
                key={service.title}
                className="
                  p-8
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}

          </div>

        </Container>
      </section>

      <section className="py-24 bg-slate-50">
        <Container>

          <div className="max-w-4xl mx-auto text-center">

            <h2 className="text-4xl font-semibold mb-6">
              Need a Customized Corporate Gifting Solution?
            </h2>

            <p className="text-slate-600 mb-10">
              Tell us your requirements and we'll help create
              a gifting solution tailored to your brand.
            </p>

            <a
              href="/request-quote"
              className="
                inline-flex
                items-center
                justify-center
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-xl
                font-medium
              "
            >
              Request Quote
            </a>

          </div>

        </Container>
      </section>

    </main>
  );
}
