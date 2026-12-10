"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"),
          company_name: d.get("company") || undefined,
          email: d.get("email"),
          phone: d.get("phone"),
          message: d.get("message"),
          preferred_contact: d.get("preferred") || "Phone",
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error || "Something went wrong");
      form.reset();
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-emerald-800">
        <p className="font-semibold text-lg">Thank you!</p>
        <p className="mt-1">We have received your message and will get back to you shortly.</p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input name="name" required minLength={2} placeholder="Your name *" className={field} autoComplete="name" />
        <input name="company" placeholder="Company" className={field} autoComplete="organization" />
        <input name="email" type="email" required placeholder="Email *" className={field} autoComplete="email" />
        <input name="phone" type="tel" required minLength={7} placeholder="Phone *" className={field} autoComplete="tel" />
      </div>
      <textarea name="message" required minLength={5} rows={5} placeholder="Tell us what you need (products, quantity, branding)… *" className={field} />
      <fieldset className="flex items-center gap-6 text-sm text-slate-600">
        <legend className="sr-only">Preferred contact</legend>
        <span>Contact me by:</span>
        <label className="flex items-center gap-2"><input type="radio" name="preferred" value="Phone" defaultChecked /> Phone</label>
        <label className="flex items-center gap-2"><input type="radio" name="preferred" value="Email" /> Email</label>
      </fieldset>
      {status === "error" && <p className="text-sm text-red-600" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-blue-600 px-8 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
