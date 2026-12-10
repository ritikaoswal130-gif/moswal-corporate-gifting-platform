/** Read-only stars. Renders nothing visible for products with no reviews yet. */
export default function StarRating({ value, count, size = 14 }: { value: number; count?: number; size?: number }) {
  if (!count) return null;
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500" aria-label={`Rated ${value} out of 5 from ${count} review${count === 1 ? "" : "s"}`}>
      <span className="relative inline-block leading-none text-slate-300" style={{ fontSize: size }} aria-hidden="true">
        ★★★★★
        <span className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-amber-500" style={{ width: `${pct}%` }}>★★★★★</span>
      </span>
      <span>{value.toFixed(1)} ({count})</span>
    </span>
  );
}
