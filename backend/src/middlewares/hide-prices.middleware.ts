import type { RequestHandler } from "express";

/**
 * Prices are stored but not shown publicly (clients quote on request).
 * Set SHOW_PRICES=true in the environment to expose them again.
 */
export const showPrices = () => process.env.SHOW_PRICES === "true";

const PRICE_KEYS = new Set(["price_min", "price_max", "price_unit"]);

function strip(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(strip);
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) if (!PRICE_KEYS.has(k)) out[k] = strip(v);
    return out;
  }
  return value;
}

/** Removes price fields from every JSON response on the routes it is mounted on. */
export const hidePrices: RequestHandler = (_req, res, next) => {
  if (showPrices()) return next();
  const json = res.json.bind(res);
  res.json = (body?: unknown) => json(strip(body));
  next();
};
