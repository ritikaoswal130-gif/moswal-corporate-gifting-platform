/**
 * Prices are hidden everywhere for now (the client gives a quotation on request).
 * Set NEXT_PUBLIC_SHOW_PRICES=true (and SHOW_PRICES=true on the backend) to bring them back.
 */
export const SHOW_PRICES = process.env.NEXT_PUBLIC_SHOW_PRICES === "true";
