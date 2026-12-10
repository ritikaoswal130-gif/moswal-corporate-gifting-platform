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

interface FolderAudit {
  folder: string;
  imageCount: number;
  subfolderCount: number;
}

function countImages(directory: string): number {
  let count = 0;

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      count += countImages(fullPath);
      continue;
    }

    const extension = path
      .extname(entry.name)
      .toLowerCase();

    if (IMAGE_EXTENSIONS.has(extension)) {
      count++;
    }
  }

  return count;
}

function countDirectSubfolders(directory: string): number {
  return fs
    .readdirSync(directory, {
      withFileTypes: true,
    })
    .filter((entry) => entry.isDirectory())
    .length;
}

function auditTopLevelFolders(): FolderAudit[] {
  const entries = fs.readdirSync(PRODUCTS_FOLDER, {
    withFileTypes: true,
  });

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const directory = path.join(
        PRODUCTS_FOLDER,
        entry.name
      );

      return {
        folder: entry.name,
        imageCount: countImages(directory),
        subfolderCount:
          countDirectSubfolders(directory),
      };
    })
    .sort((a, b) => b.imageCount - a.imageCount);
}

function main() {
  if (!fs.existsSync(PRODUCTS_FOLDER)) {
    console.error(
      `Products folder not found: ${PRODUCTS_FOLDER}`
    );

    process.exit(1);
  }

  const folders = auditTopLevelFolders();

  console.log("\nPRODUCT FOLDER AUDIT\n");

  console.log(
    "Folder".padEnd(45) +
      "Images".padEnd(12) +
      "Subfolders"
  );

  console.log("-".repeat(70));

  for (const folder of folders) {
    console.log(
      folder.folder.padEnd(45) +
        String(folder.imageCount).padEnd(12) +
        String(folder.subfolderCount)
    );
  }

  console.log("-".repeat(70));

  const totalImages = folders.reduce(
    (total, folder) =>
      total + folder.imageCount,
    0
  );

  console.log(`\nTotal images: ${totalImages}`);
  console.log(`Top-level folders: ${folders.length}`);
}

main();