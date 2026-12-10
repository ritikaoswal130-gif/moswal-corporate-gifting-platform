"use client";

import { useState } from "react";
import Container from "../ui/Container";
import { API_URL } from "@/lib/api";

interface ProductRow {
  product: string;
  quantity: string;
}

export default function RFQForm() {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [products, setProducts] = useState<ProductRow[]>([
    {
      product: "",
      quantity: "",
    },
  ]);

  const [submitted, setSubmitted] = useState(false);
  const [rfqNumber, setRfqNumber] = useState("");

  function handleProductChange(
    index: number,
    field: keyof ProductRow,
    value: string
  ) {
    const updated = [...products];
    updated[index][field] = value;
    setProducts(updated);
  }

  function addProduct() {
    setProducts([
      ...products,
      {
        product: "",
        quantity: "",
      },
    ]);
  }

  function removeProduct(index: number) {
    if (products.length === 1) return;

    setProducts(products.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

const response = await fetch(
  `${API_URL}/rfq`,
  {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      companyName,
      email,
      phone,
      products: products.map((item) => ({
        product: item.product,
        quantity: Number(item.quantity),
      })),
    }),
  }
);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setRfqNumber(data.rfqNumber);

      setCompanyName("");
      setEmail("");
      setPhone("");

      setProducts([
        {
          product: "",
          quantity: "",
        },
      ]);

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Unable to submit RFQ.");
    }
  }

  if (submitted) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="max-w-xl rounded-3xl bg-white p-12 text-center shadow-xl">

          <div className="mb-6 text-6xl">
            ✅
          </div>

          <h1 className="text-4xl font-bold">
            RFQ Submitted Successfully
          </h1>

          <p className="mt-8 text-slate-600">
            Reference Number
          </p>

          <div className="mt-4 rounded-xl bg-slate-100 py-4 text-2xl font-bold tracking-widest">
            {rfqNumber}
          </div>

          <p className="mt-8 leading-7 text-slate-600">
            Thank you for choosing
            <strong> M. Oswal Marketing.</strong>

            <br />
            <br />

            Our sales team will review your
            enquiry and contact you shortly.
          </p>

          <button
            onClick={() => setSubmitted(false)}
            className="mt-10 rounded-xl bg-blue-600 px-8 py-4 font-medium text-white hover:bg-blue-700"
          >
            Submit Another RFQ
          </button>

        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-white py-24">
      <Container>

        <div className="mx-auto max-w-5xl">

          <div className="mb-16 text-center">

            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-blue-600">
              Request A Quote
            </p>

            <h1 className="text-5xl font-semibold text-slate-900">
              Tell Us Your Requirements
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              Submit your enquiry and our sales team
              will prepare a customized quotation.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-10"
          >

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-medium">
                  Company Name *
                </label>

                <input
                  required
                  value={companyName}
                  onChange={(e) =>
                    setCompanyName(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Business Email *
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-4"
                />

              </div>

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Phone Number *
              </label>

              <input
                required
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-4"
              />

            </div>

            <div>

              <div className="mb-6 flex items-center justify-between">

                <h2 className="text-xl font-semibold">
                  Products Required
                </h2>

                <button
                  type="button"
                  onClick={addProduct}
                  className="rounded-xl border border-blue-600 px-5 py-2 font-medium text-blue-600"
                >
                  + Add Product
                </button>

              </div>

              <div className="space-y-5">

                {products.map((item, index) => (

                  <div
                    key={index}
                    className="grid gap-4 md:grid-cols-12"
                  >

                    <div className="md:col-span-7">

                      <input
                        required
                        placeholder="Product Name"
                        value={item.product}
                        onChange={(e) =>
                          handleProductChange(
                            index,
                            "product",
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-4"
                      />

                    </div>

                    <div className="md:col-span-3">

                      <input
                        required
                        type="number"
                        min="1"
                        placeholder="Quantity"
                        value={item.quantity}
                        onChange={(e) =>
                          handleProductChange(
                            index,
                            "quantity",
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-4"
                      />

                    </div>

                    <div className="md:col-span-2">

                      <button
                        type="button"
                        onClick={() =>
                          removeProduct(index)
                        }
                        className="w-full rounded-xl border border-red-300 py-4 text-red-600 hover:bg-red-50"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-10 py-4 font-medium text-white hover:bg-blue-700"
            >
              Submit RFQ
            </button>

          </form>

        </div>

      </Container>
    </section>
  );
}