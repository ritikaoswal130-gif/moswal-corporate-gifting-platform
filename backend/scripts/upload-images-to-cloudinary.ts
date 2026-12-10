/**
 * Bulk-upload catalogue images to Cloudinary.
 *
 *   npx tsx scripts/upload-images-to-cloudinary.ts            # dry run: counts and sizes only
 *   npx tsx scripts/upload-images-to-cloudinary.ts --apply    # really upload
 *   npx tsx scripts/upload-images-to-cloudinary.ts --apply --skip-scans   # skip PDF page scans
 *
 * Safe to re-run: files already in Cloudinary are not uploaded twice (overwrite is off).
 * Writes backend/reports/cloudinary-map.json  { slug: { url, public_id } }  for the DB import.
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { v2 as cloudinary } from "cloudinary";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "../..");
const PUBLIC = path.join(ROOT, "frontend/public");
const OUT = path.resolve(here, "../reports/cloudinary-map.json");
const CONCURRENCY = 4;

const apply = process.argv.includes("--apply");
const skipScans = process.argv.includes("--skip-scans");

interface P { slug: string; name: string; image_path: string; review_status: string; category: string }
const all: P[] = JSON.parse(fs.readFileSync(path.join(ROOT, "frontend/lib/catalog.json"), "utf8")).products;
let products = all.filter((p) => p.review_status === "READY" && p.category !== "Uncategorized" && p.image_path);
if (skipScans) products = products.filter((p) => !/[_-]page-\d+/i.test(p.image_path));

const abs = (p: P) => path.join(PUBLIC, decodeURIComponent(p.image_path));
const present = products.filter((p) => fs.existsSync(abs(p)));
const totalMB = present.reduce((n, p) => n + fs.statSync(abs(p)).size, 0) / 1048576;
console.log(`Products: ${products.length}, files on disk: ${present.length}, total ${totalMB.toFixed(0)} MB`);

if (!apply) {
  console.log("Dry run only. Add --apply to upload.");
  process.exit(0);
}
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error("Missing CLOUDINARY_* values in backend/.env");
  process.exit(1);
}
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const map: Record<string, { url: string; public_id: string }> = fs.existsSync(OUT)
  ? JSON.parse(fs.readFileSync(OUT, "utf8"))
  : {};
const failures: string[] = [];
let done = 0;

async function uploadOne(p: P) {
  if (map[p.slug]) return; // already uploaded in an earlier run
  try {
    const r = await cloudinary.uploader.upload(abs(p), {
      public_id: p.slug,
      folder: "moswal/products",
      overwrite: false,
      resource_type: "image",
      transformation: [{ width: 2000, height: 2000, crop: "limit" }],
    });
    map[p.slug] = { url: r.secure_url, public_id: r.public_id };
  } catch (e: any) {
    failures.push(`${p.slug}: ${e?.message ?? e}`);
  } finally {
    done++;
    if (done % 25 === 0) {
      console.log(`  ${done}/${present.length}`);
      fs.mkdirSync(path.dirname(OUT), { recursive: true });
      fs.writeFileSync(OUT, JSON.stringify(map, null, 2));
    }
  }
}

const queue = [...present];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await uploadOne(queue.shift()!);
  })
);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(map, null, 2));
console.log(`Uploaded/known: ${Object.keys(map).length}. Failed: ${failures.length}`);
failures.forEach((f) => console.log("  FAIL", f));
console.log(`Map written to ${OUT}`);
