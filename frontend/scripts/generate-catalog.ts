import * as xlsx from "xlsx";
import * as fs from "fs";
import * as path from "path";

const EXCEL_PATH = path.resolve(__dirname, "../../backend/products-catalog.xlsx");
const OUTPUT_PATH = path.resolve(__dirname, "../lib/catalog.json");

// ─── NAME CLEANING ───

function cleanProductName(rawName: string): string {
  let name = rawName;

  // Remove file extensions
  name = name.replace(/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i, "");

  // Remove Amazon-style codes: _SL1000_, _SX522_, _SL1500_, etc.
  name = name.replace(/_[A-Z]{2}\d{2,4}_/gi, "");

  // Remove random hash-looking strings (alphanumeric, 8+ chars, mixed case)
  // Examples: 41VooBfJb4L, 1A2b3C4d5E6f
  name = name.replace(/\b[a-zA-Z0-9]{10,}\b/g, "");

  // Remove standalone numbers that look like codes (5+ digits)
  name = name.replace(/\b\d{5,}\b/g, "");

  // Replace underscores, hyphens with spaces
  name = name.replace(/[_-]+/g, " ");

  // Clean up multiple spaces
  name = name.replace(/\s+/g, " ").trim();

  // Title case
  name = toTitleCase(name);

  // If name is empty after cleaning, use a fallback
  if (!name || name.length < 3) {
    return "Premium Corporate Gift";
  }

  return name;
}

function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      if (!word) return "";
      // Keep small words lowercase unless they're the first word
      const smallWords = ["a", "an", "the", "and", "or", "of", "in", "on", "at", "to", "for", "with"];
      if (smallWords.includes(word) && str.indexOf(word) > 0) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

// ─── DESCRIPTION GENERATION ───

function generateShortDescription(product: any): string {
  const name = product.clean_name || product.name;
  const category = product.category;

  const templates: Record<string, string> = {
    "Diaries & Notebooks": `${name} — premium diary suitable for corporate gifting, employee onboarding, and executive giveaways.`,
    "Drinkware": `${name} — high-quality drinkware ideal for corporate events, employee kits, and promotional campaigns.`,
    "Kitchen & Lifestyle": `${name} — lifestyle product perfect for corporate gifting, kitchen essentials, and employee rewards.`,
    "Auto Accessories": `${name} — auto accessory designed for corporate gifting, client appreciation, and brand promotions.`,
    "Wellness": `${name} — wellness product ideal for employee care programs, health initiatives, and corporate gifting.`,
    "Tech Gifts": `${name} — tech gadget perfect for corporate gifting, employee welcome kits, and promotional giveaways.`,
    "Desk Accessories": `${name} — desk essential designed for office setups, corporate gifting, and employee workstations.`,
    "Office Essentials": `${name} — office essential ideal for corporate gifting, conference giveaways, and employee supplies.`,
    "Travel": `${name} — travel accessory perfect for corporate gifting, business travel kits, and client giveaways.`,
    "Bags": `${name} — premium bag suitable for corporate gifting, employee kits, and promotional campaigns.`,
    "Pens": `${name} — premium writing instrument ideal for corporate gifting, executive sets, and promotional giveaways.`,
    "Gift Sets": `${name} — curated gift set perfect for corporate gifting, employee recognition, and client appreciation.`,
    "Apparel": `${name} — corporate apparel ideal for employee uniforms, event branding, and promotional giveaways.`,
    "Eco Friendly": `${name} — eco-friendly product perfect for sustainable corporate gifting and green initiatives.`,
    "Awards & Trophies": `${name} — premium award ideal for recognition programs, corporate events, and achievement celebrations.`,
  };

  return templates[category] || `${name} — premium corporate gifting solution for employees, clients, and events.`;
}

function generateFullDescription(product: any): string {
  const name = product.clean_name || product.name;
  const category = product.category;
  const moq = product.moq || 50;
  const material = product.material;
  const color = product.color;
  const customization = product.customization_options;

  let desc = `The ${name} is a premium ${category.toLowerCase()} product designed specifically for corporate gifting and bulk business requirements. `;

  if (material) {
    desc += `Crafted from high-quality ${material.toLowerCase()}, it offers durability and a professional finish. `;
  }

  if (color) {
    desc += `Available in ${color}, it can be matched to your brand identity. `;
  }

  desc += `It is an excellent choice for employee gifting, client appreciation, corporate events, promotional campaigns, and channel partner rewards. `;

  if (customization) {
    const options = customization.split(/,|\//).map((s: string) => s.trim()).filter(Boolean);
    if (options.length > 0) {
      desc += `Customization options include ${options.join(", ")} to showcase your brand effectively. `;
    }
  }

  desc += `Minimum order quantity starts at ${moq} units, with pan-India delivery available. Contact our team for bulk pricing and customization details.`;

  return desc;
}

// ─── HELPERS ───

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

function toBool(val: unknown): boolean {
  if (typeof val === "boolean") return val;
  if (typeof val === "number") return val === 1;
  if (typeof val === "string") {
    return ["true", "yes", "1", "y"].includes(val.toLowerCase());
  }
  return false;
}

function toNumber(val: unknown): number {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const n = parseInt(val, 10);
    return isNaN(n) ? 0 : n;
  }
  return 0;
}

// ─── MAIN ───

function generateCatalog() {
  console.log("Reading Excel:", EXCEL_PATH);

  if (!fs.existsSync(EXCEL_PATH)) {
    console.error("Excel file not found at:", EXCEL_PATH);
    process.exit(1);
  }

  const workbook = xlsx.readFile(EXCEL_PATH);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  const rawRows = xlsx.utils.sheet_to_json(worksheet, { defval: "" });
  console.log("Total rows in Excel:", rawRows.length);

  const products = rawRows
    .map((row: any) => {
      const rawName = String(row.name || "").trim();
      if (!rawName) return null;

      const cleanName = cleanProductName(rawName);
      const reviewStatus = String(row.review_status || "").trim().toUpperCase();

      // Build enriched product object
      const product = {
        name: cleanName,                              // ← cleaned name
        slug: slugify(cleanName),                     // ← slug from cleaned name
        category: String(row.category || "Uncategorized").trim(),
        brand: String(row.brand || "").trim(),
        short_description: "",                        // ← filled below
        description: "",                              // ← filled below
        image_path: String(row.image_path || "").trim(),
        moq: toNumber(row.moq),
        material: String(row.material || "").trim(),
        color: String(row.color || "").trim(),
        capacity: String(row.capacity || "").trim(),
        dimensions: String(row.dimensions || "").trim(),
        featured: toBool(row.featured),
        best_seller: toBool(row.best_seller),
        new_arrival: toBool(row.new_arrival),
        eco_friendly: toBool(row.eco_friendly),
        customization_options: String(row.customization_options || "").trim(),
        source_folder: String(row.source_folder || "").trim(),
        source_file: String(row.source_file || "").trim(),
        review_status: reviewStatus,
      };

      // Generate descriptions using cleaned data
      product.short_description = generateShortDescription({ ...product, clean_name: cleanName });
      product.description = generateFullDescription({ ...product, clean_name: cleanName });

      return product;
    })
    .filter(Boolean);

  const readyCount = products.filter(
    (p: any) => p.review_status === "READY" && p.category !== "Uncategorized"
  ).length;

  const output = {
    generated_at: new Date().toISOString(),
    total: products.length,
    ready_for_display: readyCount,
    products,
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2));
  console.log("\n✅ Catalog generated:", OUTPUT_PATH);
  console.log("Total products:", products.length);
  console.log("Ready for display:", readyCount);

  // Show sample of cleaned names
  console.log("\n📋 Sample cleaned names:");
  (products as any[]).slice(0, 5).forEach((p: any) => {
    console.log(`  "${p.source_file}" → "${p.name}"`);
  });
}

generateCatalog();