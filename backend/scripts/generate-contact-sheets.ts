import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PRODUCTS_FOLDER = path.resolve(
  process.cwd(),
  "../frontend/public/products"
);

const OUTPUT_FOLDER = path.resolve(
  process.cwd(),
  "contact-sheets"
);

const TARGET_FOLDERS = [
  "1 XECH-JAN 2026",
  "11 FUZO-2026",
  "ESBEDA",
  "New folder",
];

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
]);

const COLUMNS = 4;
const ROWS = 4;

const CELL_WIDTH = 300;
const CELL_HEIGHT = 350;

const IMAGE_WIDTH = 280;
const IMAGE_HEIGHT = 280;

const SHEET_WIDTH = COLUMNS * CELL_WIDTH;
const SHEET_HEIGHT = ROWS * CELL_HEIGHT;

interface ImageFile {
  fullPath: string;
  relativePath: string;
  filename: string;
}

function getImages(
  directory: string,
  baseDirectory: string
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
        ...getImages(
          fullPath,
          baseDirectory
        )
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
      relativePath: path.relative(
        baseDirectory,
        fullPath
      ),
      filename: entry.name,
    });
  }

  return images;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function createLabel(
  text: string,
  width: number,
  height: number
): Buffer {
  const shortened =
    text.length > 42
      ? `${text.slice(0, 39)}...`
      : text;

  const svg = `
    <svg
      width="${width}"
      height="${height}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="100%"
        height="100%"
        fill="white"
      />

      <text
        x="10"
        y="28"
        font-family="Arial"
        font-size="16"
        fill="black"
      >
        ${escapeXml(shortened)}
      </text>
    </svg>
  `;

  return Buffer.from(svg);
}

async function generateSheet(
  folderName: string,
  images: ImageFile[],
  sheetNumber: number
) {
  const composites: sharp.OverlayOptions[] = [];

  for (let index = 0; index < images.length; index++) {
    const image = images[index];

    const column = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);

    const left =
      column * CELL_WIDTH + 10;

    const top =
      row * CELL_HEIGHT + 10;

    try {
      const thumbnail = await sharp(
        image.fullPath
      )
        .rotate()
        .resize(
          IMAGE_WIDTH,
          IMAGE_HEIGHT,
          {
            fit: "contain",
            background: "white",
          }
        )
        .jpeg()
        .toBuffer();

      composites.push({
        input: thumbnail,
        left,
        top,
      });

      const label = createLabel(
        image.filename,
        IMAGE_WIDTH,
        45
      );

      composites.push({
        input: label,
        left,
        top: top + IMAGE_HEIGHT,
      });
    } catch (error) {
      console.error(
        `Unable to process: ${image.fullPath}`
      );
    }
  }

  const safeFolderName = folderName
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  const outputPath = path.join(
    OUTPUT_FOLDER,
    `${safeFolderName}-${String(
      sheetNumber
    ).padStart(2, "0")}.jpg`
  );

  await sharp({
    create: {
      width: SHEET_WIDTH,
      height: SHEET_HEIGHT,
      channels: 3,
      background: "white",
    },
  })
    .composite(composites)
    .jpeg({
      quality: 90,
    })
    .toFile(outputPath);

  console.log(`Created: ${outputPath}`);
}

async function processFolder(
  folderName: string
) {
  const folderPath = path.join(
    PRODUCTS_FOLDER,
    folderName
  );

  if (!fs.existsSync(folderPath)) {
    console.log(
      `Missing folder: ${folderName}`
    );

    return;
  }

  const images = getImages(
    folderPath,
    folderPath
  ).sort((a, b) =>
    a.relativePath.localeCompare(
      b.relativePath,
      undefined,
      {
        numeric: true,
      }
    )
  );

  console.log(
    `\n${folderName}: ${images.length} images`
  );

  const imagesPerSheet =
    COLUMNS * ROWS;

  for (
    let start = 0;
    start < images.length;
    start += imagesPerSheet
  ) {
    const batch = images.slice(
      start,
      start + imagesPerSheet
    );

    const sheetNumber =
      Math.floor(start / imagesPerSheet) + 1;

    await generateSheet(
      folderName,
      batch,
      sheetNumber
    );
  }
}

async function main() {
  fs.mkdirSync(OUTPUT_FOLDER, {
    recursive: true,
  });

  for (const folder of TARGET_FOLDERS) {
    await processFolder(folder);
  }

  console.log(
    "\nContact sheets generated successfully."
  );

  console.log(
    `Output: ${OUTPUT_FOLDER}`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});