"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";
import CustomerLists from "@/components/dashboard/CustomerLists";
import { API_URL } from "@/lib/api";

export default function DashboardPage() {
  const { user } = useAuth();

  const [rfqCount, setRfqCount] = useState(0);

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

        setRfqCount(data.length);
      } catch (err) {
        console.error(err);
      }
    }

    loadRFQs();
  }, []);

  return (
    <ProtectedRoute>
      <section className="min-h-screen bg-slate-50 py-32">
        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-4xl font-bold">
            Hello, {user?.name} 
          </h1>

          <p className="mt-2 text-slate-500">
            Welcome to your customer dashboard.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">

            {/* Company */}

            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <h2 className="mb-6 text-xl font-semibold">
                Company Details
              </h2>

              <div className="space-y-5">

                <div>
                  <p className="text-sm text-slate-500">
                    Company Name
                  </p>

                  <p className="font-medium">
                    {user?.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <p className="font-medium">
                    {user?.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Phone Number
                  </p>

                  <p className="font-medium">
                    —
                  </p>
                </div>

              </div>

            </div>

            {/* RFQs */}

            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <h2 className="mb-6 text-xl font-semibold">
                RFQs Submitted
              </h2>

              <div className="text-6xl font-bold text-blue-600">
                {rfqCount}
              </div>

              <p className="mt-4 text-slate-500">
                Total quotation requests submitted.
              </p>

            </div>

            {/* Quick Actions */}

            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <h2 className="mb-6 text-xl font-semibold">
                Quick Actions
              </h2>

              <div className="flex flex-col gap-4">

                <Link
                  href="/request-quote"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white"
                >
                  Request Quote
                </Link>

                <Link
                  href="/products"
                  className="rounded-xl border px-5 py-3 text-center"
                >
                  Browse Products
                </Link>

                <Link
                  href="/dashboard/profile"
                  className="rounded-xl border px-5 py-3 text-center"
                >
                  Edit Profile
                </Link>

              </div>

            </div>

          </div>

          <CustomerLists />
        </div>
      </section>
    </ProtectedRoute>
  );
}