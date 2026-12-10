import * as xlsx from "xlsx";
import * as path from "path";

const EXCEL_PATH = path.resolve(__dirname, "../../backend/products-catalog.xlsx");

const workbook = xlsx.readFile(EXCEL_PATH);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

const rows = xlsx.utils.sheet_to_json<any>(worksheet, { defval: "" });

console.log("Total rows:", rows.length);
console.log("\nColumn headers (first row keys):");
if (rows.length > 0) {
  console.log(Object.keys(rows[0]));
}

console.log("\nFirst 3 rows (raw):");
rows.slice(0, 3).forEach((row: any, i: number) => {
  console.log(`\n--- Row ${i} ---`);
  console.log(row);
});

// Check review_status values
console.log("\nUnique review_status values:");
const statusSet = new Set<string>();
rows.forEach((row: any) => {
  const keys = Object.keys(row);
  const statusKey = keys.find((k) => k.toLowerCase().includes("review") || k.toLowerCase().includes("status"));
  if (statusKey) {
    statusSet.add(String(row[statusKey]));
  }
});
console.log(Array.from(statusSet));

// Check category values
console.log("\nUnique category values (first 20):");
const catSet = new Set<string>();
rows.forEach((row: any) => {
  const keys = Object.keys(row);
  const catKey = keys.find((k) => k.toLowerCase().includes("category") || k.toLowerCase().includes("cat"));
  if (catKey && catSet.size < 20) {
    catSet.add(String(row[catKey]));
  }
});
console.log(Array.from(catSet));