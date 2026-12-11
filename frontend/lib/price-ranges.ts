export interface PriceRange {
  slug: string;
  label: string;
  /** inclusive lower bound in INR */
  min: number;
  /** exclusive upper bound; null = no upper limit */
  maxExclusive: number | null;
}

/** "Shop by price" ranges (INR). A product is listed by its starting price (price_min). */
export const PRICE_RANGES: PriceRange[] = [
  { slug: "1-200", label: "₹1 – ₹200", min: 1, maxExclusive: 201 },
  { slug: "201-500", label: "₹201 – ₹500", min: 201, maxExclusive: 501 },
  { slug: "501-800", label: "₹501 – ₹800", min: 501, maxExclusive: 801 },
  { slug: "801-1200", label: "₹801 – ₹1,200", min: 801, maxExclusive: 1201 },
  { slug: "1201-1500", label: "₹1,201 – ₹1,500", min: 1201, maxExclusive: 1501 },
  { slug: "1501-2000", label: "₹1,501 – ₹2,000", min: 1501, maxExclusive: 2001 },
  { slug: "2001-3000", label: "₹2,001 – ₹3,000", min: 2001, maxExclusive: 3001 },
  { slug: "above-3000", label: "Above ₹3,000", min: 3001, maxExclusive: null },
];

export const getPriceRange = (slug: string) => PRICE_RANGES.find((r) => r.slug === slug);

/** A product belongs to a range when it has been tagged with that range in /admin. */
export const inRange = (p: { price_range?: string | null }, r: PriceRange) => p.price_range === r.slug;

export const formatINR = (v: number) => `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export function priceText(p: { price_min?: number | null; price_max?: number | null; price_unit?: string }): string | null {
  if (p.price_min === null || p.price_min === undefined) return null;
  const unit = p.price_unit ? ` / ${p.price_unit}` : "";
  return p.price_max && p.price_max > p.price_min
    ? `${formatINR(p.price_min)} – ${formatINR(p.price_max)}${unit}`
    : `From ${formatINR(p.price_min)}${unit}`;
}
