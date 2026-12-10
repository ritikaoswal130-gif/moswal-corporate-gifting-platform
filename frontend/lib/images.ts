// Maps product slugs to folder names in public/products/
const PRODUCT_FOLDER_MAP: Record<string, string> = {
  "premium-water-bottle": "BOTTLES",
  "corporate-polo-t-shirt": "ELAN",
  "executive-gift-set": "MOM-GIFT COMBOS",
  "wireless-power-bank": "MOM-POWER BANK",
};

// Maps category slugs to folder names
const CATEGORY_FOLDER_MAP: Record<string, string> = {
  drinkware: "BOTTLES",
  apparel: "ELAN",
  "tech-gifts": "MOM-POWER BANK",
  "gift-sets": "MOM-GIFT COMBOS",
  "corporate-apparel": "ELAN",
  bottles: "BOTTLES",
  mugs: "MUGS-250-350",
  pens: "PENS",
  bags: "LAPTOP BACKPACK",
  "laptop-bags": "LAPTOP BACKPACK",
  trophies: "PRAJKTA -TROPHY",
  tiffins: "TIFFINS",
  flasks: "TO MAIL FLASK",
  organisers: "ORGANISER AND SLEEVES",
  "gift-combos": "MOM-GIFT COMBOS",
  keychains: "MOM-KEYCHAINS-",
  lamps: "MOM-LAMPS",
  desktops: "MOM-DESKTOPS",
  duffel: "MIX DUFFEL",
  overnighter: "OVERNIGHTER",
  sling: "SLING BAG",
};

export function getProductImagePath(
  productSlug: string,
  filename: string = "1.jpg"
): string {
  const folder = PRODUCT_FOLDER_MAP[productSlug];
  if (!folder) return "";
  return `/products/${encodeURIComponent(folder)}/${filename}`;
}

export function getCategoryImagePath(
  categorySlug: string,
  filename: string = "1.jpg"
): string {
  const folder = CATEGORY_FOLDER_MAP[categorySlug];
  if (!folder) return "";
  return `/products/${encodeURIComponent(folder)}/${filename}`;
}

export function getProductGalleryPaths(productSlug: string): string[] {
  const folder = PRODUCT_FOLDER_MAP[productSlug];
  if (!folder) return [];
  const base = `/products/${encodeURIComponent(folder)}`;
  return [`${base}/1.jpg`, `${base}/2.jpg`, `${base}/3.jpg`, `${base}/4.jpg`];
}
