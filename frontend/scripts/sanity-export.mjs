import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "lib", "catalog.json"), "utf8"));
const output = path.join(root, "sanity-import.ndjson");

const slugify = (value) => value.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-");
const categories = [...new Set(catalog.products.map((product) => product.category).filter((category) => category && category !== "Uncategorized"))].sort();
const categoryId = new Map(categories.map((title) => [title, `category-${slugify(title)}`]));

const categoryDocuments = categories.map((title, index) => ({
  _id: categoryId.get(title),
  _type: "category",
  title,
  slug: { _type: "slug", current: slugify(title) },
  sortOrder: (index + 1) * 10,
  enabled: true,
}));

const productDocuments = catalog.products
  .filter((product) => categoryId.has(product.category))
  .map((product, index) => ({
    _id: `legacy-product-${String(index + 1).padStart(4, "0")}`,
    _type: "product",
    title: product.name,
    slug: { _type: "slug", current: `${product.slug || slugify(product.name)}-${index + 1}` },
    category: { _type: "reference", _ref: categoryId.get(product.category) },
    brand: product.brand || undefined,
    imageUrl: product.image_path,
    shortDescription: product.short_description || undefined,
    description: product.description || undefined,
    moq: product.moq || 50,
    material: product.material || undefined,
    color: product.color || undefined,
    capacity: product.capacity || undefined,
    dimensions: product.dimensions || undefined,
    customizationOptions: (product.customization_options || "").split(/,|\/|\|/).map((value) => value.trim()).filter(Boolean),
    featured: Boolean(product.featured),
    visible: false,
    reviewStatus: "needsReview",
    legacySourceFile: product.source_file || undefined,
  }));

fs.writeFileSync(output, [...categoryDocuments, ...productDocuments].map(JSON.stringify).join("\n") + "\n");
console.log(`Created ${output} with ${categoryDocuments.length} categories and ${productDocuments.length} products.`);
console.log("Every imported product is hidden until it is reviewed and approved in Sanity Studio.");
