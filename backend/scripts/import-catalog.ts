/**
 * Import the READY products of frontend/lib/catalog.json into Postgres.
 *
 *   npx tsx scripts/import-catalog.ts           # dry run (nothing written)
 *   npx tsx scripts/import-catalog.ts --apply   # write categories, brands, products, images
 *
 * - Needs backend/reports/cloudinary-map.json (from upload-images-to-cloudinary.ts).
 * - Safe to re-run: products whose slug already exists are skipped.
 * - Prices are left empty (fill them in the admin or from your price catalogue).
 * - Products flagged for review in the catalogue (duplicates, bad names/categories) are NOT imported.
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/config/prisma.js";
import { slugify } from "../src/utils/slug.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "../..");
const apply = process.argv.includes("--apply");

interface CP {
  name: string; slug: string; category: string; brand?: string; short_description?: string; description?: string;
  image_path: string; moq?: number; material?: string; color?: string; capacity?: string; dimensions?: string;
  featured?: boolean; best_seller?: boolean; new_arrival?: boolean; eco_friendly?: boolean;
  customization_options?: string; review_status: string; source_file?: string;
}

const catalog: CP[] = JSON.parse(fs.readFileSync(path.join(ROOT, "frontend/lib/catalog.json"), "utf8")).products;
const mapFile = path.resolve(here, "../reports/cloudinary-map.json");
const map: Record<string, { url: string; public_id: string }> = fs.existsSync(mapFile) ? JSON.parse(fs.readFileSync(mapFile, "utf8")) : {};

const ready = catalog.filter((p) => p.review_status === "READY" && p.category !== "Uncategorized");
const clean = (n: string, fallback: string) => {
  const c = n.replace(/^[^A-Za-z0-9]+/, "").replace(/\s+/g, " ").trim();
  return c.length >= 2 ? c : fallback;
};
const opt = (v?: string) => (v && v.trim() ? v.trim() : null);

const categoryNames = [...new Set(ready.map((p) => p.category))].sort();
const brandNames = [...new Set(ready.map((p) => p.brand?.trim()).filter(Boolean) as string[])];
console.log(`Catalogue: ${catalog.length} rows, ${ready.length} READY to import, ${catalog.length - ready.length} left for review`);
console.log(`Categories: ${categoryNames.length}, brands: ${brandNames.length}, images mapped: ${ready.filter((p) => map[p.slug]).length}/${ready.length}`);
if (!apply) { console.log("Dry run only. Add --apply to write."); await prisma.$disconnect(); process.exit(0); }

// categories + brands
const catId: Record<string, string> = {};
for (const [i, name] of categoryNames.entries()) {
  const c = await prisma.category.upsert({
    where: { name }, update: {}, create: { name, slug: slugify(name), sort_order: i },
  });
  catId[name] = c.id;
}
const brandId: Record<string, string> = {};
for (const name of brandNames) {
  brandId[name] = (await prisma.brand.upsert({ where: { name }, update: {}, create: { name } })).id;
}

const usedSlugs = new Set((await prisma.product.findMany({ select: { slug: true } })).map((p) => p.slug));
const imageOwner = new Set<string>(); // a Cloudinary asset is "owned" by only one product
let created = 0, skipped = 0, noImage = 0, sharedImage = 0;

for (const p of ready) {
  const name = clean(p.name, clean(p.source_file ?? "", "Product"));
  const base = slugify(name) || "product";
  let slug = base;
  const exists = usedSlugs.has(base);
  // re-run safety: an existing identical slug means "already imported"
  if (exists && (await prisma.product.findUnique({ where: { slug: base }, select: { name: true } }))?.name === name) { skipped++; continue; }
  for (let i = 2; usedSlugs.has(slug); i++) slug = `${base}-${i}`;
  usedSlugs.add(slug);

  const img = map[p.slug];
  if (!img) noImage++;
  const owns = img && !imageOwner.has(img.public_id);
  if (img && !owns) sharedImage++;
  if (img) imageOwner.add(img.public_id);

  await prisma.product.create({
    data: {
      name, slug,
      description: opt(p.description), short_description: opt(p.short_description),
      category_id: catId[p.category],
      brand_id: p.brand?.trim() ? brandId[p.brand.trim()] : null,
      material: opt(p.material), color: opt(p.color), capacity: opt(p.capacity), dimensions: opt(p.dimensions),
      moq: p.moq && p.moq > 0 ? p.moq : 50,
      featured: !!p.featured, best_seller: !!p.best_seller, new_arrival: !!p.new_arrival, eco_friendly: !!p.eco_friendly,
      customization_options: p.customization_options ? p.customization_options.split(",").map((s) => s.trim()).filter(Boolean) : undefined,
      active: true,
      images: img
        ? { create: [{ url: img.url, public_id: owns ? img.public_id : null, alt_text: name, is_primary: true, display_order: 0 }] }
        : undefined,
    },
  });
  created++;
  if (created % 100 === 0) console.log(`  ${created} created...`);
}

console.log(`Done. Created ${created}, skipped (already there) ${skipped}, without image ${noImage}, sharing another product's image ${sharedImage}.`);
console.log(`DB now: ${await prisma.category.count()} categories, ${await prisma.product.count()} products, ${await prisma.productImage.count()} images.`);
await prisma.$disconnect();
