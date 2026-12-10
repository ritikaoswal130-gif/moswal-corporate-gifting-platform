import fs from "node:fs";
import path from "node:path";

const PRODUCTS_FOLDER = path.resolve(
  process.cwd(),
  "../frontend/public/products"
);

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
]);

const TARGET_FOLDERS = [
  "1 XECH-JAN 2026",
  "11 FUZO-2026",
  "AA-MIX BRANDED",
  "New folder",
  "ESBEDA",
  "ELAN",
  "B PLAST",
];

function isImage(filename: string): boolean {
  return IMAGE_EXTENSIONS.has(
    path.extname(filename).toLowerCase()
  );
}

function getImages(directory: string): string[] {
  const images: string[] = [];

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(
      directory,
      entry.name
    );

    if (entry.isDirectory()) {
      const nestedImages = getImages(fullPath);

      images.push(
        ...nestedImages.map((image) =>
          path.join(entry.name, image)
        )
      );

      continue;
    }

    if (isImage(entry.name)) {
      images.push(entry.name);
    }
  }

  return images;
}

function main() {
  console.log("\nPRODUCT FILE AUDIT\n");

  for (const folderName of TARGET_FOLDERS) {
    const folderPath = path.join(
      PRODUCTS_FOLDER,
      folderName
    );

    if (!fs.existsSync(folderPath)) {
      console.log(
        `\nMISSING FOLDER: ${folderName}`
      );

      continue;
    }

    const images = getImages(folderPath);

    console.log("\n");
    console.log("=".repeat(80));
    console.log(`FOLDER: ${folderName}`);
    console.log(`TOTAL IMAGES: ${images.length}`);
    console.log("=".repeat(80));

    for (const image of images) {
      console.log(image);
    }
  }
}

main();