import Container from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <main>

      {/* HERO */}

      <section className="py-24 bg-slate-50">
        <Container>

          <div className="max-w-4xl">

            <p className="uppercase tracking-[0.25em] text-sm text-blue-600 mb-4">
              About Us
            </p>

            <h1 className="text-5xl md:text-6xl font-semibold text-slate-900 leading-tight">
              Premium Corporate Gifting Solutions Since 1989
            </h1>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed">
              M. Oswal Marketing helps businesses create meaningful
              gifting experiences through customized merchandise,
              employee welcome kits, promotional products and premium
              corporate gifts delivered across India.
            </p>

          </div>

        </Container>
      </section>

      {/* STORY */}

      <section className="py-24">
        <Container>

          <div className="grid lg:grid-cols-2 gap-16">

            <div>
              <h2 className="text-4xl font-semibold mb-8">
                Our Journey
              </h2>

              <p className="text-slate-600 leading-relaxed mb-6">
                Established in 1989, M. Oswal Marketing has worked
                with organizations across industries, providing
                customized gifting solutions for employee engagement,
                client appreciation programs, corporate events and
                promotional campaigns.
              </p>

              <p className="text-slate-600 leading-relaxed">
                Our focus has always been quality products,
                dependable execution and long-term client
                relationships.
              </p>
            </div>

            <div className="bg-slate-100 rounded-3xl min-h-[400px] flex items-center justify-center">
              <span className="text-slate-400">
                Company Image Placeholder
              </span>
            </div>

          </div>

        </Container>
      </section>

      {/* SERVICES */}

      <section className="py-24 bg-slate-50">
        <Container>

          <div className="text-center mb-16">

            <p className="uppercase tracking-[0.25em] text-sm text-blue-600 mb-4">
              What We Offer
            </p>

            <h2 className="text-5xl font-semibold">
              Corporate Gifting Services
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              "Screen Printing",
              "Embroidery",
              "Laser Engraving",
              "Custom Packaging",
            ].map((service) => (
              <div
                key={service}
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  border
                  border-slate-200
                "
              >
                <h3 className="font-semibold text-xl">
                  {service}
                </h3>
              </div>
            ))}

          </div>

        </Container>
      </section>

      {/* CONTACT */}

      <section className="py-24">
        <Container>

          <div className="grid lg:grid-cols-2 gap-16">

            <div>

              <p className="uppercase tracking-[0.25em] text-sm text-blue-600 mb-4">
                Contact Us
              </p>

              <h2 className="text-5xl font-semibold mb-8">
                Let's Discuss Your Requirement
              </h2>

              <div className="space-y-6 text-slate-600">

                <div>
                  <strong>Email:</strong>
                  <br />
                  info@moswalmarketing.com
                </div>

                <div>
                  <strong>Phone:</strong>
                  <br />
                  +91 XXXXX XXXXX
                </div>

                <div>
                  <strong>Location:</strong>
                  <br />
                  Pune, Maharashtra, India
                </div>

              </div>

            </div>

            <div className="bg-slate-100 rounded-3xl min-h-[400px] flex items-center justify-center">
              <span className="text-slate-400">
                Google Maps Placeholder
              </span>
            </div>

          </div>

        </Container>
      </section>

    </main>
  );
}