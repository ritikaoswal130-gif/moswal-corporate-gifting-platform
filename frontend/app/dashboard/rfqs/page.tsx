"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { API_URL } from "@/lib/api";

interface RFQItem {
  product_name: string;
  quantity: number;
}

interface RFQ {
  id: string;
  rfq_number: string;
  created_at: string;
  items: RFQItem[];
}

export default function MyRFQsPage() {
  const [rfqs, setRfqs] = useState<RFQ[]>([]);

  useEffect(() => {
    async function loadRFQs() {
      try {
        const token = localStorage.getItem("token");

const response = await fetch(
  `${API_URL}/rfq`,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

        if (!response.ok) return;

        const data = await response.json();

        setRfqs(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadRFQs();
  }, []);

  return (
    <ProtectedRoute>

      <section className="min-h-screen bg-slate-50 py-32">

        <div className="mx-auto max-w-6xl">

          <h1 className="mb-10 text-4xl font-bold">
            My RFQs
          </h1>

          {rfqs.length === 0 ? (

            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              No RFQs submitted yet.
            </div>

          ) : (

            <div className="space-y-6">

              {rfqs.map((rfq) => (

                <div
                  key={rfq.id}
                  className="rounded-2xl bg-white p-8 shadow-sm"
                >

                  <div className="flex items-center justify-between">

                    <h2 className="text-xl font-bold">
                      {rfq.rfq_number}
                    </h2>

                    <span className="text-slate-500">
                      {new Date(
                        rfq.created_at
                      ).toLocaleDateString()}
                    </span>

                  </div>

                  <div className="mt-6 space-y-3">

                    {rfq.items.map((item, index) => (

                      <div
                        key={index}
                        className="flex justify-between border-b pb-2"
                      >

                        <span>
                          {item.product_name}
                        </span>

                        <span>
                          Qty : {item.quantity}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>

    </ProtectedRoute>
  );
}