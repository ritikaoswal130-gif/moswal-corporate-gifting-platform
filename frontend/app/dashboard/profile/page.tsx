"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();

  const [companyName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [phone] = useState("");

  return (
    <ProtectedRoute>
      <section className="min-h-screen bg-slate-50 py-32">

        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-10 shadow-sm">

          <h1 className="mb-10 text-3xl font-bold">
            Company Profile
          </h1>

          <div className="space-y-6">

            <div>
              <label className="mb-2 block font-medium">
                Company Name
              </label>

              <input
                value={companyName}
                disabled
                className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Business Email
              </label>

              <input
                value={email}
                disabled
                className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Phone Number
              </label>

              <input
                value={phone}
                disabled
                placeholder="Will be available soon"
                className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3"
              />
            </div>

          </div>

        </div>

      </section>
    </ProtectedRoute>
  );
}