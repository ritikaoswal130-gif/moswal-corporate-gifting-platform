"use client";

import Container from "../ui/Container";

export default function RFQForm() {
  return (
    <section className="py-24 bg-white min-h-screen">
      <Container>

        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[0.2em] text-sm text-blue-600 mb-4">
              Request A Quote
            </p>

            <h1 className="text-5xl font-semibold text-slate-900">
              Tell Us Your Requirements
            </h1>

            <p className="mt-6 text-slate-600 text-lg">
              Share your gifting requirements and our team will get back
              with a customized quotation.
            </p>

          </div>

          <form className="space-y-8">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Company Name
                </label>

                <input
                  type="text"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Phone Number
                </label>

                <input
                  type="tel"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">
                  Product
                </label>

                <input
                  type="text"
                  placeholder="Premium Water Bottle"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Quantity
                </label>

                <input
                  type="number"
                  className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    px-4
                    py-4
                  "
                />
              </div>

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Customization Requirements
              </label>

              <input
                type="text"
                placeholder="Screen Printing, Embroidery, Laser Engraving..."
                className="
                  w-full
                  border
                  border-slate-300
                  rounded-xl
                  px-4
                  py-4
                "
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Additional Notes
              </label>

              <textarea
                rows={6}
                className="
                  w-full
                  border
                  border-slate-300
                  rounded-xl
                  px-4
                  py-4
                "
              />

            </div>

            <button
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-xl
                font-medium
              "
            >
              Submit RFQ
            </button>

          </form>

        </div>

      </Container>
    </section>
  );
}