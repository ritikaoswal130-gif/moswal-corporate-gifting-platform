/** "Shop by price" tags. Products are tagged with one of these slugs; no actual price is stored or shown. */
export const PRICE_RANGE_SLUGS = [
  "1-200", "201-500", "501-800", "801-1200", "1201-1500", "1501-2000", "2001-3000", "above-3000",
] as const;
export type PriceRangeSlug = (typeof PRICE_RANGE_SLUGS)[number];
