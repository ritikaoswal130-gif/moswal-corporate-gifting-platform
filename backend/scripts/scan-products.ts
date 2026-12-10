import fs from "node:fs";
import path from "node:path";
import { XLSX } from "./lib/xlsx-compat.js";

interface ProductRow {
  name: string;
  category: string;
  brand: string;
  image_path: string;
  moq: number;
  material: string;
  color: string;
  capacity: string;
  dimensions: string;
  featured: boolean;
  best_seller: boolean;
  new_arrival: boolean;
  eco_friendly: boolean;
  customization_options: string;
}

const PRODUCTS_FOLDER = path.resolve(
  process.cwd(),
  "../frontend/public/products"
);

const OUTPUT_FILE = path.resolve(
  process.cwd(),
  "products-scanned.xlsx"
);

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
]);

const CATEGORY_MAP: Record<string, string> = {
  bottles: "Drinkware",
  bottle: "Drinkware",
  mugs: "Drinkware",
  mug: "Drinkware",
  flask: "Drinkware",
  flasks: "Drinkware",

  tiffins: "Office Essentials",
  tiffin: "Office Essentials",

  pens: "Pens",
  pen: "Pens",

  "laptop backpack": "Bags",
  backpack: "Bags",
  "laptop sleeve": "Bags",
  "sling bag": "Bags",
  "mix duffel": "Travel",
  duffel: "Travel",
  overnighter: "Travel",

  "organiser and sleeves": "Office Essentials",
  organiser: "Office Essentials",
  organizer: "Office Essentials",

  desktops: "Desk Accessories",
  desktop: "Desk Accessories",
  lamps: "Desk Accessories",
  lamp: "Desk Accessories",

  "power bank": "Tech Gifts",
  "power banks": "Tech Gifts",
  "wireless chargers": "Tech Gifts",
  "wireless charger": "Tech Gifts",

  keychains: "Office Essentials",
  keychain: "Office Essentials",

  trophy: "Awards",
  trophies: "Awards",

  diary: "Diaries",
  diaries: "Diaries",

  "gift combos": "Gift Sets",
  gifts: "Gift Sets",
  combo: "Gift Sets",
  "2 in 1": "Gift Sets",
  "3 in 1": "Gift Sets",
  "4 in 1": "Gift Sets",
  "5 in 1": "Gift Sets",
  "6 in 1": "Gift Sets",

  "eco friendly": "Eco Friendly",
  eco: "Eco Friendly",

  tshirts: "Apparel",
  tshirt: "Apparel",
  "t-shirts": "Apparel",
  "t-shirt": "Apparel",

  caps: "Apparel",
  cap: "Apparel",
};

const BRAND_MAP: Record<string, string> = {
  xech: "XECH",
  esbeda: "ESBEDA",
  elan: "ELAN",
  poonam: "POONAM",
  anmol: "ANMOL",
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanProductName(filename: string): string {
  const extension = path.extname(filename);

  let name = path.basename(filename, extension);

  name = name
    .replace(/[_-]+/g, " ")
    .replace(/\b(img|image|photo|copy|edited)\b/gi, "")
    .replace(/\b\d{8,}\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!name) {
    return path.basename(filename, extension);
  }

  return name
    .split(" ")
    .map((word) => {
      if (word.length <= 3 && /^[a-zA-Z]+$/.test(word)) {
        return word.toUpperCase();
      }

      return (
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
      );
    })
    .join(" ");
}

function detectCategory(folderParts: string[]): string {
  const searchablePath = normalize(folderParts.join(" "));

  const matches = Object.entries(CATEGORY_MAP).sort(
    ([a], [b]) => b.length - a.length
  );

  for (const [keyword, category] of matches) {
    if (searchablePath.includes(keyword)) {
      return category;
    }
  }

  return "Uncategorized";
}

function detectBrand(folderParts: string[]): string {
  const searchablePath = normalize(folderParts.join(" "));

  for (const [keyword, brand] of Object.entries(BRAND_MAP)) {
    if (searchablePath.includes(keyword)) {
      return brand;
    }
  }

  return "";
}

function detectEcoFriendly(
  folderParts: string[],
  filename: string
): boolean {
  const value = normalize(
    `${folderParts.join(" ")} ${filename}`
  );

  return (
    value.includes("eco") ||
    value.includes("bamboo") ||
    value.includes("jute")
  );
}

function getCustomizationOptions(
  category: string
): string {
  const customizationMap: Record<string, string> = {
    Drinkware: "Laser Engraving,Screen Printing,UV Printing",
    Bags: "Screen Printing,Embroidery",
    "Office Essentials":
      "Screen Printing,Laser Engraving,UV Printing",
    "Tech Gifts":
      "Laser Engraving,UV Printing,Screen Printing",
    Diaries: "Debossing,Screen Printing,UV Printing",
    Pens: "Laser Engraving,UV Printing",
    "Gift Sets":
      "Laser Engraving,Screen Printing,UV Printing",
    "Eco Friendly":
      "Screen Printing,Laser Engraving",
    Travel: "Screen Printing,Embroidery",
    Awards: "Laser Engraving,UV Printing",
    "Desk Accessories":
      "Laser Engraving,UV Printing",
    Apparel: "Screen Printing,Embroidery",
  };

  return customizationMap[category] ?? "";
}

function scanDirectory(
  directory: string,
  relativeParts: string[] = []
): ProductRow[] {
  const products: ProductRow[] = [];

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      products.push(
        ...scanDirectory(fullPath, [
          ...relativeParts,
          entry.name,
        ])
      );

      continue;
    }

    const extension = path
      .extname(entry.name)
      .toLowerCase();

    if (!IMAGE_EXTENSIONS.has(extension)) {
      continue;
    }

    const category = detectCategory(relativeParts);
    const brand = detectBrand(relativeParts);

    const relativeImagePath = path
      .join(
        "/products",
        ...relativeParts,
        entry.name
      )
      .replace(/\\/g, "/");

    products.push({
      name: cleanProductName(entry.name),
      category,
      brand,
      image_path: relativeImagePath,
      moq: 50,
      material: "",
      color: "",
      capacity: "",
      dimensions: "",
      featured: false,
      best_seller: false,
      new_arrival: false,
      eco_friendly: detectEcoFriendly(
        relativeParts,
        entry.name
      ),
      customization_options:
        getCustomizationOptions(category),
    });
  }

  return products;
}

async function main() {
  if (!fs.existsSync(PRODUCTS_FOLDER)) {
    console.error(
      `Products folder not found:\n${PRODUCTS_FOLDER}`
    );

    process.exit(1);
  }

  console.log("Scanning product folders...");
  console.log(PRODUCTS_FOLDER);

  const products = scanDirectory(PRODUCTS_FOLDER);

  console.log(`Found ${products.length} images.`);

  const categoryCounts = products.reduce<
    Record<string, number>
  >((counts, product) => {
    counts[product.category] =
      (counts[product.category] ?? 0) + 1;

    return counts;
  }, {});

  console.log("\nCategory summary:");

  for (const [category, count] of Object.entries(
    categoryCounts
  )) {
    console.log(`${category}: ${count}`);
  }

  const worksheet = XLSX.utils.json_to_sheet(products);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Products"
  );

  await XLSX.writeFile(workbook, OUTPUT_FILE);

  console.log(
    `\nExcel generated successfully:\n${OUTPUT_FILE}`
  );
}

main();