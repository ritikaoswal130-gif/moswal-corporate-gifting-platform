"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import StarRating from "@/components/products/StarRating";
import { openLogin } from "@/components/products/ProductActions";

interface Review { id: string; rating: number; title: string | null; comment: string | null; created_at: string; user: { name: string; company_name: string | null } }

export default function ReviewsSection({ productId, avg, count }: { productId: string; avg: number; count: number }) {
  const { user } = useAuth();
  const [items, setItems] = useState<Review[] | null>(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch(`/reviews/product/${productId}?limit=20`).then((r) => setItems(r.data.items)).catch(() => setItems([]));
  }, [productId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) return setError("Please choose a star rating.");
    setState("sending"); setError("");
    try {
      await apiFetch(`/reviews/product/${productId}`, {
        method: "POST",
        body: JSON.stringify({ rating, title: title || undefined, comment: comment || undefined }),
      });
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your review.");
      setState("idle");
    }
  }

  return (
    <section className="mt-24" aria-labelledby="reviews-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="reviews-heading" className="text-3xl font-semibold">Customer reviews</h2>
          <div className="mt-2">{count ? <StarRating value={avg} count={count} size={20} /> : <p className="text-slate-500">No reviews yet. Be the first to rate this product.</p>}</div>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {items?.map((r) => (
            <article key={r.id} className="border-b border-slate-200 pb-6">
              <p className="text-amber-500" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-slate-300">{"★".repeat(5 - r.rating)}</span></p>
              {r.title && <h3 className="mt-1 font-semibold text-slate-900">{r.title}</h3>}
              {r.comment && <p className="mt-1 text-slate-600 whitespace-pre-wrap">{r.comment}</p>}
              <p className="mt-2 text-sm text-slate-400">{r.user.name}{r.user.company_name ? `, ${r.user.company_name}` : ""} · {new Date(r.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</p>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 h-fit">
          <h3 className="text-lg font-semibold">Rate this product</h3>
          {!user ? (
            <>
              <p className="mt-2 text-sm text-slate-600">Log in to share your rating with other buyers.</p>
              <button type="button" onClick={openLogin} className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700">Log in to review</button>
            </>
          ) : state === "sent" ? (
            <p className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">Thank you! Your review will appear once our team approves it.</p>
          ) : (
            <form onSubmit={submit} className="mt-3 space-y-3">
              <div role="radiogroup" aria-label="Star rating" className="flex gap-1 text-3xl">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)} onClick={() => setRating(n)}
                    className={(hover || rating) >= n ? "text-amber-500" : "text-slate-300"}>★</button>
                ))}
              </div>
              <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="Headline (optional)" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm" />
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={2000} rows={4} placeholder="Share your experience (optional)" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm" />
              {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
              <button type="submit" disabled={state === "sending"} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">{state === "sending" ? "Sending…" : "Submit review"}</button>
              <p className="text-xs text-slate-400">Reviews are checked before they are published.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
