import fs from "node:fs";
import path from "node:path";
import { XLSX } from "./lib/xlsx-compat.js";

const PRODUCTS_FOLDER = path.resolve(
  process.cwd(),
  "../frontend/public/products"
);

const OUTPUT_FILE = path.resolve(
  process.cwd(),
  "products-catalog.xlsx"
);

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
]);

interface CatalogProduct {
  name: string;
  slug: string;
  category: string;
  brand: string;

  short_description: string;
  description: string;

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

  source_folder: string;
  source_file: string;

  review_status: string;
}

interface ImageFile {
  fullPath: string;
  relativePath: string;
  filename: string;
  folderParts: string[];
}

/* ------------------------------------------------ */
/* CATEGORY CONFIGURATION */
/* ------------------------------------------------ */

const CATEGORY_MAP: Record<string, string> = {
  bottle: "Drinkware",
  bottles: "Drinkware",

  mug: "Drinkware",
  mugs: "Drinkware",

  flask: "Drinkware",
  flasks: "Drinkware",

  coffee: "Drinkware",

  tiffin: "Kitchen & Lifestyle",
  tiffins: "Kitchen & Lifestyle",

  pen: "Pens",
  pens: "Pens",

  diary: "Diaries & Notebooks",
  diaries: "Diaries & Notebooks",

  notebook: "Diaries & Notebooks",

  backpack: "Bags",

  "laptop backpack": "Bags",

  "laptop bag": "Bags",

  "laptop sleeve": "Bags",

  "sling bag": "Bags",

  sleeve: "Bags",

  duffel: "Travel",

  overnighter: "Travel",

  organiser: "Office Essentials",

  organizer: "Office Essentials",

  desktop: "Desk Accessories",

  lamp: "Desk Accessories",

  lamps: "Desk Accessories",

  "power bank": "Tech Gifts",

  "wireless charger": "Tech Gifts",

  charger: "Tech Gifts",

  keychain: "Office Essentials",

  trophy: "Awards & Trophies",

  trophies: "Awards & Trophies",

  combo: "Gift Sets",

  gift: "Gift Sets",

  gifts: "Gift Sets",

  eco: "Eco Friendly",

  bamboo: "Eco Friendly",

  jute: "Eco Friendly",

  tshirt: "Apparel",

  tshirts: "Apparel",

  "t-shirt": "Apparel",

  "t-shirts": "Apparel",

  apparel: "Apparel",

  cap: "Apparel",

  caps: "Apparel",
};

/* ------------------------------------------------ */
/* BRAND CONFIGURATION */
/* ------------------------------------------------ */

const BRAND_MAP: Record<string, string> = {
  xech: "XECH",
  fuzo: "FUZO",
  esbeda: "ESBEDA",
  elan: "ELAN",
  poonam: "POONAM",
  anmol: "ANMOL",

  adidas: "ADIDAS",
  arrow: "ARROW",
  hummel: "HUMMEL",

  "marks spencer": "MARKS & SPENCER",
  "marks & spencer": "MARKS & SPENCER",

  "us polo": "US POLO",
  uspolo: "US POLO",

  "monte carlo": "MONTE CARLO",

  parx: "PARX",
};

/* ------------------------------------------------ */
/* FUZO PRODUCT NAMES */
/* ------------------------------------------------ */

const FUZO_PRODUCTS = [
  "Vivid Decor Lamp",
  "Rover Electric Kettle & Cook Pot",
  "Brewster Borosilicate Mug",
  "Kollar Neck Pillow",
  "Auburn Desk Utility",
  "Illuminati Gravity Flip Lamp",
  "Zapp Travel Adapter",
  "Gale Desk Utility",
  "Grid Word Clock",
  "Vector Briefcase Bag",
  "Transit Laptop Backpack",
  "Beacon Desk Lamp",
  "Raylax Torch Massager",
  "MU6 Wireless Speaker",
  "Gleam Desk Lamp",
  "Ray Desk Lamp",
  "Groot Desk Utility",
  "Stash Tech Pouch",
  "Cape Laptop Backpack",
  "EcoBundle Desk Utility",
  "Polaris Magnetic Light",
  "Strand Magnetic Light",
  "Aegis Laptop Backpack",
  "Nimble Power Bank Notebook",
  "Armour Chest Bag",
  "Allure 2.0 Magnetic Lamp",
  "CableVerse Cable Kit",
  "Spool Charging Kit",
  "Arch Wireless Charger",
  "Beam Desk Lamp",
  "Toto Luggage Scale",
  "EcoFizz Wheat Straw Mug",
  "EcoFloat Wheat Straw Mug",
  "Nudge Glass Bottle",
  "Bubble Glass Bottle",
  "Gaze Glass Bottle",
  "Thanos Steel Mug",
  "EcoFrost Glass Bottle",
  "Ripple Juicer Blender",
  "Grease Tool Set",
  "Casper Wireless Mouse",
  "Slick Writing Pad",
  "Flare Pen Set",
  "Slumber 2.0 Desk Gadget",
  "Bolt Wireless Charger",
  "Snooze Charging Clock",
  "Crate Desktop Gadget",
  "ATB Desktop Gadget",
  "FlipSip Glass Mug",
  "Staple Laptop Backpack",
  "Featherlite Laptop Backpack",
  "Commuter 3.0 Laptop Compartment Bag",
  "Travelease Travel Adapter",
  "Flintstone Notebook Gift Set",
  "Brik Desk Organizer",
  "Velour Laptop Sleeve",
  "Constance Temperature Mug",
  "Atom Steel Bottle",
  "Gulp Steel Bottle",
  "Quad Desk Gadget",
  "OCD Gadget Organizer",
  "Envoy Messenger Bag",
  "UV Cleanz Sterilizing Bag",
  "Fluid Bluetooth Neckband",
  "Wave Glass Bottle",
  "PYD Desk Gadget",
  "Explorer 3-in-1 Bag",
  "Neo Laptop Backpack",
  "Pockate Card Holder",
  "Infused Glass Bottle",
  "Power Play Charging Cable",
  "e-ID Charging Lanyard",
  "Tap N Sway Desktop Light",
  "Globe Trotter Travel Kit",
  "The Minch Travel Adapter",
  "Caneta Metal Pen",
  "Reed Rollerball Pen",
  "Penna Metal Pen",
  "Calamus Metal Pen",
  "The Associate Organizer",
  "The Guide Notebook",
  "The Attendant Notebook",
  "The Custodian Notebook",
  "The Assignee Notebook",
  "The Surrogate Notebook",
  "The Stooge Notebook",
  "The Clerk Notebook",
  "The Aide Cork Notebook",
  "The Pupil Notebook",
  "The Agent Organizer",
  "The Delegate Organizer Notebook",
  "The Abettor Notebook",
  "The Assistant Notebook",
];

/* ------------------------------------------------ */
/* HELPERS */
/* ------------------------------------------------ */

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanProductName(filename: string): string {
  const extension = path.extname(filename);

  let value = path.basename(
    filename,
    extension
  );

  value = value
    .replace(/[_-]+/g, " ")
    .replace(
      /\b(img|image|photo|copy|edited|final)\b/gi,
      ""
    )
    .replace(/\b\d{8,}\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!value) {
    return "Product";
  }

  return value
    .split(" ")
    .map((word) => {
      if (/^[A-Z0-9]{2,}$/.test(word)) {
        return word;
      }

      return (
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
      );
    })
    .join(" ");
}

function extractPageNumber(
  filename: string
): number | null {
  const match = filename.match(
    /page[-_\s]?0*(\d+)/i
  );

  if (!match) {
    return null;
  }

  return Number(match[1]);
}

/* ------------------------------------------------ */
/* IMAGE SCANNER */
/* ------------------------------------------------ */

function getImages(
  directory: string,
  folderParts: string[] = []
): ImageFile[] {
  const images: ImageFile[] = [];

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(
      directory,
      entry.name
    );

    if (entry.isDirectory()) {
      images.push(
        ...getImages(fullPath, [
          ...folderParts,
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

    images.push({
      fullPath,

      relativePath: path
        .relative(
          PRODUCTS_FOLDER,
          fullPath
        )
        .replace(/\\/g, "/"),

      filename: entry.name,

      folderParts,
    });
  }

  return images;
}

/* ------------------------------------------------ */
/* BRAND DETECTION */
/* ------------------------------------------------ */

function detectBrand(
  image: ImageFile
): string {
  const searchable = normalize(
    `${image.folderParts.join(" ")} ${
      image.filename
    }`
  );

  const entries = Object.entries(
    BRAND_MAP
  ).sort(
    ([a], [b]) => b.length - a.length
  );

  for (const [keyword, brand] of entries) {
    if (searchable.includes(keyword)) {
      return brand;
    }
  }

  return "";
}

/* ------------------------------------------------ */
/* XECH CATEGORY DETECTION */
/* ------------------------------------------------ */

function detectXechCategory(
  page: number
): string {
  if (page >= 1 && page <= 4) {
    return "Drinkware";
  }

  if (page >= 5 && page <= 9) {
    return "Kitchen & Lifestyle";
  }

  if (page >= 10 && page <= 15) {
    return "Auto Accessories";
  }

  if (page >= 16 && page <= 19) {
    return "Wellness";
  }

  if (page >= 20 && page <= 23) {
    return "Kitchen & Lifestyle";
  }

  if (page >= 24 && page <= 36) {
    return "Tech Gifts";
  }

  if (page >= 37 && page <= 47) {
    return "Desk Accessories";
  }

  if (page >= 48 && page <= 68) {
    return "Desk Accessories";
  }

  if (page >= 69 && page <= 79) {
    return "Desk Accessories";
  }

  if (page >= 80 && page <= 87) {
    return "Tech Gifts";
  }

  if (page >= 88 && page <= 93) {
    return "Tech Gifts";
  }

  if (page >= 94 && page <= 100) {
    return "Tech Gifts";
  }

  if (page >= 101 && page <= 102) {
    return "Office Essentials";
  }

  return "Uncategorized";
}

/* ------------------------------------------------ */
/* FUZO CATEGORY DETECTION */
/* ------------------------------------------------ */

function detectFuzoCategory(
  productName: string
): string {
  const value = normalize(productName);

  if (
    value.includes("bottle") ||
    value.includes("mug")
  ) {
    return "Drinkware";
  }

  if (
    value.includes("backpack") ||
    value.includes("briefcase") ||
    value.includes("messenger bag") ||
    value.includes("chest bag") ||
    value.includes("laptop sleeve")
  ) {
    return "Bags";
  }

  if (
    value.includes("travel") ||
    value.includes("luggage")
  ) {
    return "Travel";
  }

  if (
    value.includes("notebook") ||
    value.includes("writing pad")
  ) {
    return "Diaries & Notebooks";
  }

  if (
    value.includes("pen")
  ) {
    return "Pens";
  }

  if (
    value.includes("gift set")
  ) {
    return "Gift Sets";
  }

  if (
    value.includes("lamp") ||
    value.includes("light") ||
    value.includes("desk") ||
    value.includes("clock")
  ) {
    return "Desk Accessories";
  }

  if (
    value.includes("wireless") ||
    value.includes("charger") ||
    value.includes("charging") ||
    value.includes("speaker") ||
    value.includes("mouse") ||
    value.includes("neckband") ||
    value.includes("cable")
  ) {
    return "Tech Gifts";
  }

  if (
    value.includes("kettle") ||
    value.includes("cook pot") ||
    value.includes("juicer") ||
    value.includes("tool set")
  ) {
    return "Kitchen & Lifestyle";
  }

  if (
    value.includes("massager") ||
    value.includes("neck pillow")
  ) {
    return "Wellness";
  }

  if (
    value.includes("organizer") ||
    value.includes("organiser") ||
    value.includes("card holder") ||
    value.includes("lanyard")
  ) {
    return "Office Essentials";
  }

  return "Office Essentials";
}

/* ------------------------------------------------ */
/* GENERAL CATEGORY DETECTION */
/* ------------------------------------------------ */

function detectGeneralCategory(
  image: ImageFile
): string {
  const searchable = normalize(
    `${image.folderParts.join(" ")} ${
      image.filename
    }`
  );

  const entries = Object.entries(
    CATEGORY_MAP
  ).sort(
    ([a], [b]) => b.length - a.length
  );

  for (const [keyword, category] of entries) {
    if (searchable.includes(keyword)) {
      return category;
    }
  }

  return "Uncategorized";
}

/* ------------------------------------------------ */
/* ECO DETECTION */
/* ------------------------------------------------ */

function detectEcoFriendly(
  image: ImageFile,
  productName: string
): boolean {
  const searchable = normalize(
    `${image.folderParts.join(" ")} ${
      image.filename
    } ${productName}`
  );

  return (
    searchable.includes("eco") ||
    searchable.includes("bamboo") ||
    searchable.includes("jute") ||
    searchable.includes("wheat straw") ||
    searchable.includes("cork")
  );
}

/* ------------------------------------------------ */
/* CUSTOMIZATION */
/* ------------------------------------------------ */

function getCustomizationOptions(
  category: string
): string {
  const options: Record<string, string> = {
    Apparel:
      "Screen Printing,Embroidery",

    Bags:
      "Screen Printing,Embroidery",

    Drinkware:
      "Laser Engraving,Screen Printing,UV Printing",

    "Gift Sets":
      "Laser Engraving,Screen Printing,UV Printing",

    "Tech Gifts":
      "Laser Engraving,UV Printing,Screen Printing",

    "Office Essentials":
      "Screen Printing,Laser Engraving,UV Printing",

    "Diaries & Notebooks":
      "Debossing,Screen Printing,UV Printing",

    Pens:
      "Laser Engraving,UV Printing",

    "Desk Accessories":
      "Laser Engraving,UV Printing",

    "Eco Friendly":
      "Screen Printing,Laser Engraving",

    Travel:
      "Screen Printing,Embroidery",

    "Awards & Trophies":
      "Laser Engraving,UV Printing",

    "Kitchen & Lifestyle":
      "Laser Engraving,Screen Printing",

    Wellness:
      "Screen Printing,UV Printing",

    "Auto Accessories":
      "Screen Printing,UV Printing",
  };

  return options[category] ?? "";
}

/* ------------------------------------------------ */
/* DESCRIPTION GENERATION */
/* ------------------------------------------------ */

function generateShortDescription(
  name: string,
  category: string
): string {
  return `${name} designed for corporate gifting, employee programs, client gifting and branded promotional requirements.`;
}

function generateDescription(
  name: string,
  category: string,
  brand: string
): string {
  const brandText = brand
    ? ` from ${brand}`
    : "";

  return `${name}${brandText} is a ${category.toLowerCase()} product suitable for corporate gifting and bulk business requirements. It can be considered for employee gifting, client appreciation, corporate events and promotional campaigns. Branding and customization options are available based on order requirements.`;
}

/* ------------------------------------------------ */
/* PRODUCT BUILDERS */
/* ------------------------------------------------ */

function buildXechProduct(
  image: ImageFile
): CatalogProduct | null {
  const page = extractPageNumber(
    image.filename
  );

  if (!page || page === 103) {
    return null;
  }

  const category =
    detectXechCategory(page);

  const name = `XECH Catalog Product ${String(
    page
  ).padStart(3, "0")}`;

  return createProduct({
    image,
    name,
    category,
    brand: "XECH",
    reviewStatus: "REVIEW_NAME",
  });
}

function buildFuzoProduct(
  image: ImageFile
): CatalogProduct {
  const page = extractPageNumber(
    image.filename
  );

  let name: string;

  if (
    page &&
    FUZO_PRODUCTS[page - 1]
  ) {
    name = FUZO_PRODUCTS[page - 1];
  } else {
    name = cleanProductName(
      image.filename
    );
  }

  const category =
    detectFuzoCategory(name);

  return createProduct({
    image,
    name,
    category,
    brand: "FUZO",
    reviewStatus:
      category === "Uncategorized"
        ? "REVIEW_CATEGORY"
        : "READY",
  });
}

function buildGeneralProduct(
  image: ImageFile
): CatalogProduct {
  const name = cleanProductName(
    image.filename
  );

  const category =
    detectGeneralCategory(image);

  const brand = detectBrand(image);

  return createProduct({
    image,
    name,
    category,
    brand,
    reviewStatus:
      category === "Uncategorized"
        ? "REVIEW_CATEGORY"
        : "READY",
  });
}

function createProduct({
  image,
  name,
  category,
  brand,
  reviewStatus,
}: {
  image: ImageFile;
  name: string;
  category: string;
  brand: string;
  reviewStatus: string;
}): CatalogProduct {
  return {
    name,

    slug: slugify(
      brand
        ? `${brand}-${name}`
        : name
    ),

    category,

    brand,

    short_description:
      generateShortDescription(
        name,
        category
      ),

    description: generateDescription(
      name,
      category,
      brand
    ),

    image_path: `/products/${image.relativePath}`,

    moq: 50,

    material: "",
    color: "",
    capacity: "",
    dimensions: "",

    featured: false,
    best_seller: false,
    new_arrival: false,

    eco_friendly:
      detectEcoFriendly(
        image,
        name
      ),

    customization_options:
      getCustomizationOptions(category),

    source_folder:
      image.folderParts[0] ?? "",

    source_file: image.filename,

    review_status: reviewStatus,
  };
}

/* ------------------------------------------------ */
/* UNIQUE SLUGS */
/* ------------------------------------------------ */

function ensureUniqueSlugs(
  products: CatalogProduct[]
): CatalogProduct[] {
  const slugCounts = new Map<
    string,
    number
  >();

  return products.map((product) => {
    const currentCount =
      slugCounts.get(product.slug) ?? 0;

    slugCounts.set(
      product.slug,
      currentCount + 1
    );

    if (currentCount === 0) {
      return product;
    }

    return {
      ...product,
      slug: `${product.slug}-${
        currentCount + 1
      }`,
      review_status:
        product.review_status === "READY"
          ? "REVIEW_DUPLICATE"
          : product.review_status,
    };
  });
}

/* ------------------------------------------------ */
/* EXCEL */
/* ------------------------------------------------ */

function createWorkbook(
  products: CatalogProduct[]
) {
  const workbook = XLSX.utils.book_new();

  const productSheet =
    XLSX.utils.json_to_sheet(products);

  XLSX.utils.book_append_sheet(
    workbook,
    productSheet,
    "Products"
  );

  const reviewProducts = products.filter(
    (product) =>
      product.review_status !== "READY"
  );

  const reviewSheet =
    XLSX.utils.json_to_sheet(
      reviewProducts
    );

  XLSX.utils.book_append_sheet(
    workbook,
    reviewSheet,
    "Needs Review"
  );

  const categorySummary = Object.entries(
    products.reduce<Record<string, number>>(
      (summary, product) => {
        summary[product.category] =
          (summary[product.category] ?? 0) +
          1;

        return summary;
      },
      {}
    )
  ).map(([category, products]) => ({
    category,
    products,
  }));

  const categorySheet =
    XLSX.utils.json_to_sheet(
      categorySummary
    );

  XLSX.utils.book_append_sheet(
    workbook,
    categorySheet,
    "Category Summary"
  );

  const brandSummary = Object.entries(
    products.reduce<Record<string, number>>(
      (summary, product) => {
        const brand =
          product.brand || "UNBRANDED";

        summary[brand] =
          (summary[brand] ?? 0) + 1;

        return summary;
      },
      {}
    )
  ).map(([brand, products]) => ({
    brand,
    products,
  }));

  const brandSheet =
    XLSX.utils.json_to_sheet(
      brandSummary
    );

  XLSX.utils.book_append_sheet(
    workbook,
    brandSheet,
    "Brand Summary"
  );

  return workbook;
}

/* ------------------------------------------------ */
/* MAIN */
/* ------------------------------------------------ */

async function main() {
  if (!fs.existsSync(PRODUCTS_FOLDER)) {
    console.error(
      `Products folder not found:\n${PRODUCTS_FOLDER}`
    );

    process.exit(1);
  }

  console.log(
    "\nBuilding product catalog...\n"
  );

  const images = getImages(
    PRODUCTS_FOLDER
  );

  console.log(
    `Images found: ${images.length}`
  );

  const products: CatalogProduct[] = [];

  for (const image of images) {
    const rootFolder =
      normalize(
        image.folderParts[0] ?? ""
      );

    if (rootFolder.includes("xech")) {
      const product =
        buildXechProduct(image);

      if (product) {
        products.push(product);
      }

      continue;
    }

    if (rootFolder.includes("fuzo")) {
      products.push(
        buildFuzoProduct(image)
      );

      continue;
    }

    products.push(
      buildGeneralProduct(image)
    );
  }

  const finalProducts =
    ensureUniqueSlugs(products);

  const readyCount =
    finalProducts.filter(
      (product) =>
        product.review_status === "READY"
    ).length;

  const reviewCount =
    finalProducts.length - readyCount;

  const uncategorizedCount =
    finalProducts.filter(
      (product) =>
        product.category ===
        "Uncategorized"
    ).length;

  console.log(
    `Catalog products: ${finalProducts.length}`
  );

  console.log(
    `Ready: ${readyCount}`
  );

  console.log(
    `Needs review: ${reviewCount}`
  );

  console.log(
    `Uncategorized: ${uncategorizedCount}`
  );

  const workbook = createWorkbook(
    finalProducts
  );

  await XLSX.writeFile(
    workbook,
    OUTPUT_FILE
  );

  console.log(
    `\nCatalog generated successfully:`
  );

  console.log(OUTPUT_FILE);
}

main();