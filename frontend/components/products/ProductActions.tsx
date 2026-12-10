"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

export const openLogin = () => window.dispatchEvent(new Event("open-login"));

/** Records the visit for logged-in customers ("recently viewed") and offers a Save button. */
export default function ProductActions({ productId }: { productId: string }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) { setSaved(false); return; }
    apiFetch(`/me/views/${productId}`, { method: "POST" }).catch(() => {});
    apiFetch("/me/favorites")
      .then((r) => setSaved((r?.data ?? []).some((f: any) => f.product.id === productId)))
      .catch(() => {});
  }, [user, productId]);

  async function toggle() {
    if (!user) return openLogin();
    setBusy(true);
    try {
      await apiFetch(`/me/favorites/${productId}`, { method: saved ? "DELETE" : "PUT" });
      setSaved(!saved);
    } catch {}
    setBusy(false);
  }

  return (
    <button type="button" onClick={toggle} disabled={busy} aria-pressed={saved}
      className="border border-slate-300 hover:bg-slate-50 text-slate-900 px-6 py-4 rounded-xl font-medium transition-all duration-300 disabled:opacity-60">
      {saved ? "♥ Saved" : "♡ Save"}
    </button>
  );
}
