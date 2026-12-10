/**
 * Read-only audit of frontend/lib/catalog.json.
 * Flags wrong categories, bad names, bad/shared/missing images.
 * Output: backend/reports/catalog-audit.csv (open in Excel; fill the "correct_*" and price columns).
 * Run: npx tsx scripts/audit-catalog.ts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "../..");
const CATALOG = path.join(ROOT, "frontend/lib/catalog.json");
const PUBLIC = path.join(ROOT, "frontend/public");
const OUT_DIR = path.resolve(here, "../reports");

interface P {
  name: string; slug: string; category: string; image_path: string;
  source_folder: string; source_file: string; review_status: string; moq: number;
}

// keyword -> category it most likely belongs to
const KEYWORDS: [RegExp, string][] = [
  [/\b(diary|diaries|notebook|planner|journal)\b/i, "Diaries & Notebooks"],
  [/\b(pen|pens|pencil|marker|highlighter)\b/i, "Pens"],
  [/\b(bottle|flask|sipper|mug|tumbler|cup|glass|thermos)\b/i, "Drinkware"],
  [/\b(bag|backpack|tote|pouch|wallet|sling|duffle|laptop sleeve)\b/i, "Bags"],
  [/\b(shirt|t-shirt|tshirt|cap|hoodie|jacket|polo|apparel)\b/i, "Apparel"],
  [/\b(trophy|award|memento|plaque)\b/i, "Awards & Trophies"],
  [/\b(speaker|earbud|earphone|headphone|charger|power ?bank|usb|adapter|smart ?watch|neckband)\b/i, "Tech Gifts"],
  [/\b(desk|organizer|organiser|clock|lamp|stand|calendar)\b/i, "Desk Accessories"],
  [/\b(combo|hamper|gift set|kit)\b/i, "Gift Sets"],
];

const BAD_FILE = /(whatsapp|^img[_-]?\d|^dsc|screenshot|\bcopy\b|\(\d+\)|^[0-9a-f]{8}-[0-9a-f]{4}-|[_-]page-\d+|^image\d*\.)/i;
const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const products: P[] = JSON.parse(fs.readFileSync(CATALOG, "utf8")).products;
const live = products.filter((p) => p.review_status === "READY" && p.category !== "Uncategorized");

const imageUse = new Map<string, number>();
const nameUse = new Map<string, number>();
for (const p of live) {
  imageUse.set(p.image_path, (imageUse.get(p.image_path) ?? 0) + 1);
  const k = p.name.toLowerCase();
  nameUse.set(k, (nameUse.get(k) ?? 0) + 1);
}

const counts: Record<string, number> = {};
const rows: string[] = [];

for (const p of live) {
  const issues: string[] = [];
  let suggested = "";

  // --- name ---
  const words = p.name.trim().split(/\s+/);
  if (!/^[A-Za-z0-9]/.test(p.name)) issues.push("NAME_STARTS_WITH_SYMBOL");
  if (words[0]?.length === 1 && words.length > 1) issues.push("NAME_SINGLE_LETTER_PREFIX");
  if (/\b(copy|whatsapp|img|screenshot)\b/i.test(p.name) || /^\W*\d+\W*$/.test(p.name)) issues.push("NAME_JUNK");
  if (/[A-Za-z]+\d{3,}/.test(p.name)) issues.push("NAME_HAS_CODE");
  if (p.name.length < 4) issues.push("NAME_TOO_SHORT");
  if ((nameUse.get(p.name.toLowerCase()) ?? 0) > 1) issues.push("NAME_DUPLICATE");

  // --- image ---
  const file = decodeURIComponent(path.basename(p.image_path || ""));
  if (!p.image_path) issues.push("IMAGE_MISSING");
  else if (!fs.existsSync(path.join(PUBLIC, decodeURIComponent(p.image_path)))) issues.push("IMAGE_FILE_NOT_ON_DISK");
  if (BAD_FILE.test(file)) issues.push(/[_-]page-\d+/i.test(file) ? "IMAGE_IS_CATALOGUE_PAGE_SCAN" : "IMAGE_FILENAME_UNCLEAR");
  if ((imageUse.get(p.image_path) ?? 0) > 1) issues.push("IMAGE_SHARED_BY_MULTIPLE_PRODUCTS");

  // --- category (name keywords, then image folder) ---
  const hit = KEYWORDS.find(([re]) => re.test(p.name));
  if (hit && hit[1] !== p.category) { issues.push("CATEGORY_MISMATCH_NAME"); suggested = hit[1]; }
  const folderHit = KEYWORDS.find(([re]) => re.test(p.source_folder ?? ""));
  if (folderHit && folderHit[1] !== p.category && !suggested) { issues.push("CATEGORY_MISMATCH_FOLDER"); suggested = folderHit[1]; }

  for (const i of issues) counts[i] = (counts[i] ?? 0) + 1;
  rows.push(
    [p.slug, p.name, p.category, suggested, issues.join(" | "), p.image_path, p.source_folder, "", "", "", "", ""].map(csv).join(",")
  );
}

const header = ["slug","name","current_category","suggested_category","issues","image_path","source_folder","correct_name","correct_category","price_min_inr","price_max_inr","unit"];
// products with issues first
const hasIssue = (r: string) => r.split('","')[4] !== "";
const sorted = [...rows.filter(hasIssue), ...rows.filter((r) => !hasIssue(r))];
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "catalog-audit.csv"), "\uFEFF" + header.join(",") + "\n" + sorted.join("\n"));

const flagged = rows.filter(hasIssue).length;
console.log(`Products audited: ${live.length}`);
console.log(`Products with at least one issue: ${flagged}`);
console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${k}: ${v}`).join("\n"));
console.log(`\nReport: ${path.join(OUT_DIR, "catalog-audit.csv")}`);
